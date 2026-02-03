// ChatViewModel.ts

import { useState } from 'react';
import { ChatViewContract, Message } from './chatViewContract';

// Configure your backend URL here
const API_BASE_URL = import.meta.env.VITE_API_URL;

export const useChatViewModel = (): ChatViewContract => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Kumusta! Ako ay iyong AI assistant mula sa DOST-Kalinga. Paano kita matutulungan ngayong araw?',
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    try {
      const res = await fetch(`${API_BASE_URL}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: text.trim() }),
      });

      if (!res.ok) throw new Error('Server error');

      const data = await res.json();
      const answer = data.text || 'Walang sagot mula sa AI';

      // Add AI response
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: answer,
        sender: 'ai',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (err) {
      console.error('Error:', err);
      
      // Add error message
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Paumanhin, may problema sa koneksyon. Pakisubukan ulit.',
        sender: 'ai',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const clearChat = () => {
    setMessages([{
      id: '1',
      text: 'Kumusta! Ako ay iyong AI assistant mula sa DOST-Kalinga. Paano kita matutulungan ngayong araw?',
      sender: 'ai',
      timestamp: new Date()
    }]);
  };

  return { messages, isTyping, sendMessage, clearChat };
};