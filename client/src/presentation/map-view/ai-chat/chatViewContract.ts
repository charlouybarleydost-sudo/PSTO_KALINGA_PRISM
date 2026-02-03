export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

export interface ChatViewContract {
  messages: Message[];
  isTyping: boolean;
  sendMessage: (text: string) => void;
  clearChat: () => void;
}