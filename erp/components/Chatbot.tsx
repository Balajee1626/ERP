import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User } from 'lucide-react';
import { createChatSession } from '../services/geminiService';
import Card from './ui/Card';
import Button from './ui/Button';
import Input from './ui/Input';
import type { ChatMessage } from '../types';
import type { ErpData } from '../hooks/useErpData';
import type { Chat } from '@google/genai';

interface ChatbotProps {
  erpData: ErpData;
}

const Chatbot: React.FC<ChatbotProps> = ({ erpData }) => {
  const [chat, setChat] = useState<Chat | null>(null);
  const [history, setHistory] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const chatSession = createChatSession(erpData);
    if(chatSession){
        setChat(chatSession);
    }
  }, [erpData]);

  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  }, [history]);

  const handleSend = async () => {
    if (!input.trim() || isLoading || !chat) return;

    const userMessage: ChatMessage = { sender: 'user', text: input };
    setHistory(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const stream = await chat.sendMessageStream({ message: input });
      
      let botResponse = '';
      setHistory(prev => [...prev, { sender: 'bot', text: '...' }]);

      for await (const chunk of stream) {
        botResponse += chunk.text;
        setHistory(prev => {
          const newHistory = [...prev];
          newHistory[newHistory.length - 1] = { sender: 'bot', text: botResponse };
          return newHistory;
        });
      }
    } catch (error) {
      console.error('Gemini API error:', error);
      setHistory(prev => [...prev, { sender: 'bot', text: 'Sorry, I encountered an error. Please try again.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="flex flex-col h-[70vh]">
      <h4 className="text-lg font-semibold text-text-main mb-4">AI Assistant</h4>
      <div ref={chatBoxRef} className="flex-1 overflow-y-auto pr-4 space-y-4">
        {history.map((msg, index) => (
          <div key={index} className={`flex gap-3 items-start ${msg.sender === 'user' ? 'justify-end' : ''}`}>
            {msg.sender === 'bot' && <div className="bg-primary p-2 rounded-full"><Bot className="h-5 w-5 text-white"/></div>}
            <div className={`max-w-md p-3 rounded-xl ${msg.sender === 'user' ? 'bg-secondary' : 'bg-secondary'}`}>
              <p className="text-text-main whitespace-pre-wrap">{msg.text}</p>
            </div>
             {msg.sender === 'user' && <div className="bg-secondary p-2 rounded-full"><User className="h-5 w-5 text-white"/></div>}
          </div>
        ))}
        {isLoading && history[history.length-1].sender === 'user' && (
            <div className="flex gap-3 items-start">
              <div className="bg-primary p-2 rounded-full"><Bot className="h-5 w-5 text-white"/></div>
              <div className="max-w-md p-3 rounded-xl bg-secondary">
                <div className="flex items-center gap-2">
                    <span className="h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                    <span className="h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                    <span className="h-2 w-2 bg-primary rounded-full animate-bounce"></span>
                </div>
              </div>
            </div>
        )}
      </div>
      <div className="mt-4 flex gap-2">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask about sales, inventory, customers..."
          disabled={isLoading || !chat}
        />
        <Button onClick={handleSend} disabled={isLoading || !chat}>
          <Send className="h-5 w-5"/>
        </Button>
      </div>
       {!process.env.API_KEY && (
          <p className="text-xs text-amber-400 mt-2">API_KEY is not configured. Chatbot is disabled.</p>
        )}
    </Card>
  );
};

export default Chatbot;