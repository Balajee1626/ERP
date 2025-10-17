
import { GoogleGenAI, Chat } from "@google/genai";
import type { ErpData } from '../hooks/useErpData';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd handle this more gracefully.
  // For this context, we assume the key is present.
  console.warn("API_KEY environment variable not set. Chatbot will not function.");
}

const ai = new GoogleGenAI({apiKey: API_KEY!});

export const createChatSession = (erpData: ErpData): Chat | null => {
  if (!API_KEY) return null;
  
  const systemInstruction = `You are a helpful and friendly AI assistant for an ERP (Enterprise Resource Planning) system.
Your goal is to answer user questions based on the real-time data provided.
Be concise and clear in your answers.

Here is the current summary of the ERP data:
- Total Sales: ₹${erpData.totalSales.toLocaleString()}
- Total Inventory Items: ${erpData.inventoryCount} units across ${erpData.inventory.length} unique products.
- Total Customers: ${erpData.customerCount}

When asked about specific data, you can use this information. For example, if a user asks for the total sales, you respond with the value above.
Do not make up data. If you don't have the information, say that you cannot access that specific detail.
Start the conversation by greeting the user and asking how you can help.`;

  const chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: systemInstruction,
    },
  });

  return chat;
};
