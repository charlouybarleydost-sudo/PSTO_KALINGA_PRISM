// ChatView.tsx

import { Bot, X, Minimize2, Send } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useChatViewModel } from './chatViewModel';

interface ChatViewProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ChatView: React.FC<ChatViewProps> = ({ isOpen, onClose }) => {
  const { messages, isTyping, sendMessage, clearChat } = useChatViewModel();
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const handleSend = () => {
    if (!inputText.trim()) return;
    sendMessage(inputText);
    setInputText('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[600px] max-w-[calc(100vw-3rem)] max-h-[calc(100vh-3rem)] md:bottom-24 md:right-6 md:w-96 md:h-[600px] sm:max-w-[90vw] sm:max-h-[80vh] max-sm:bottom-4 max-sm:right-4 max-sm:w-[calc(100vw-2rem)] max-sm:h-[70vh] bg-white rounded-2xl shadow-2xl border-2 border-slate-200 flex flex-col z-[1002] overflow-hidden">
      {/* Header */}
      <div className="bg-[#003366] px-6 py-5 max-sm:px-4 max-sm:py-4 flex items-center justify-between">
        <div className="flex items-center gap-3 max-sm:gap-2.5">
          <div className="w-12 h-12 max-sm:w-10 max-sm:h-10 bg-white/90 rounded-2xl flex items-center justify-center shadow-sm">
            <Bot size={24} className="text-[#003366] max-sm:w-5 max-sm:h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-white text-lg max-sm:text-base">AI Assistant</h3>
            <div className="flex items-center gap-1.5 mt-0.5">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <p className="text-xs text-white/80 max-sm:text-[11px]">Powered by AI</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 max-sm:gap-1">
          <button
            onClick={onClose}
            className="text-white/90 hover:text-white hover:bg-white/10 rounded-xl p-2 max-sm:p-1.5 transition-all"
            title="Minimize"
          >
            <Minimize2 size={20} className="max-sm:w-4 max-sm:h-4" />
          </button>
          <button
            onClick={onClose}
            className="text-white/90 hover:text-white hover:bg-white/10 rounded-xl p-2 max-sm:p-1.5 transition-all"
            title="Close"
          >
            <X size={20} className="max-sm:w-4 max-sm:h-4" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 max-sm:p-4 space-y-5 max-sm:space-y-4 bg-gray-50">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {message.sender === 'ai' && (
              <div className="w-10 h-10 max-sm:w-8 max-sm:h-8 bg-green-100 rounded-2xl flex items-center justify-center mr-3 max-sm:mr-2 flex-shrink-0">
                <Bot size={20} className="text-[#003366] max-sm:w-4 max-sm:h-4" />
              </div>
            )}
            <div
              className={`max-w-[75%] sm:max-w-[80%] rounded-3xl px-5 py-3.5 max-sm:px-4 max-sm:py-3 ${
                message.sender === 'user'
                  ? 'bg-[#003366] text-white shadow-md'
                  : 'bg-white text-gray-800 shadow-sm border border-gray-100'
              }`}
            >
              <p className="text-[15px] max-sm:text-sm leading-relaxed">{message.text}</p>
            </div>
          </div>
        ))}
      
        {isTyping && (
          <div className="flex justify-start">
            <div className="w-10 h-10 max-sm:w-8 max-sm:h-8 bg-green-100 rounded-2xl flex items-center justify-center mr-3 max-sm:mr-2 flex-shrink-0">
              <Bot size={20} className="text-green-600 max-sm:w-4 max-sm:h-4" />
            </div>
            <div className="bg-white border border-gray-100 rounded-3xl shadow-sm px-5 py-3.5 max-sm:px-4 max-sm:py-3">
              <div className="flex gap-1.5">
                <div className="w-2 h-2 max-sm:w-1.5 max-sm:h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 max-sm:w-1.5 max-sm:h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 max-sm:w-1.5 max-sm:h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}
      
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-5 max-sm:p-4 bg-white border-t border-gray-200">
        <div className="flex gap-3 max-sm:gap-2 items-end">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            className="flex-1 px-5 py-3.5 max-sm:px-4 max-sm:py-3 border-2 border-gray-200 rounded-3xl focus:outline-none focus:border-[#003366] text-[15px] max-sm:text-sm transition-colors"
          />
          <button
            onClick={handleSend}
            disabled={!inputText.trim()}
            className="bg-[#003366] hover:bg-[#003390] disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-2xl p-3.5 max-sm:p-3 transition-colors flex-shrink-0"
          >
            <Send size={22} className="max-sm:w-5 max-sm:h-5" />
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-3 max-sm:mt-2 text-center">
  Ask our AI Assistant about DOST–Kalinga projects, locations, status updates, and development initiatives.
</p>

      </div>
    </div>
  );
};