import React, { useState, FormEvent } from 'react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

interface AuthScreenProps {
  onLogin: () => void;
}

const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!username || !password) {
      setError('Please fill in all fields.');
      return;
    }

    if (isLogin) {
      // Hardcoded credentials for demo purposes
      if (username === 'admin' && password === '1234') {
        try {
          localStorage.setItem('erpUser', JSON.stringify({ username, password, role: 'admin' }));
          onLogin();
        } catch (err) {
          setError('Could not start session. Please try again.');
        }
        return;
      }

      try {
        const savedUser = JSON.parse(localStorage.getItem('erpUser') || '{}');
        if (savedUser.username === username && savedUser.password === password) {
          // If no role, default to 'user' for backward compatibility
          const role = savedUser.role || (savedUser.username === 'admin' ? 'admin' : 'user');
          localStorage.setItem('erpUser', JSON.stringify({ ...savedUser, role }));
          onLogin();
        } else {
          setError('Invalid credentials. Please try again or sign up.');
        }
      } catch (err) {
        setError('An error occurred. Please try again.');
      }
    } else {
      try {
        // For signup, assign role: 'user' unless username is 'admin'
        const role = username === 'admin' ? 'admin' : 'user';
        localStorage.setItem('erpUser', JSON.stringify({ username, password, role }));
        alert('Signup successful! Please log in.');
        setIsLogin(true);
        setUsername('');
        setPassword('');
      } catch (err) {
        setError('Could not save user. Please try again.');
      }
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-background to-secondary p-4">
      <div className="w-full max-w-md p-8 space-y-6 bg-surface rounded-2xl shadow-2xl border border-secondary">
        <h2 className="text-3xl font-bold text-center text-text-main">
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h2>
        <p className="text-center text-text-secondary">
          {isLogin ? 'Log in to your ERP Dashboard' : 'Get started with your new account'}
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input 
            type="text" 
            placeholder="Username" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            aria-label="Username"
          />
          <Input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-label="Password"
          />
          {error && <p className="text-red-400 text-sm" role="alert">{error}</p>}
          <Button type="submit" className="w-full !mt-6">
            {isLogin ? 'Login' : 'Sign Up'}
          </Button>
        </form>
        <p className="text-sm text-center text-text-secondary">
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <button onClick={() => { setIsLogin(!isLogin); setError('')}} className="font-medium text-primary hover:underline">
            {isLogin ? 'Sign up' : 'Log in'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthScreen;