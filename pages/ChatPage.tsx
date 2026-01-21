
import React, { useState, useRef, useEffect } from 'react';
import { Pet } from '../types';
import { sendMessageStreamToGemini } from '../services/gemini';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'owner';
  timestamp: Date;
  isStreaming?: boolean;
}

interface ChatPageProps {
  pet: Pet;
  onBack: () => void;
}

const ChatPage: React.FC<ChatPageProps> = ({ pet, onBack }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: `您好！我是 ${pet.shelter.name}的工作人员。看到您对我们的 ${pet.name} 感兴趣，我非常高兴。它真的是一只很特别的${pet.breed}。有什么我可以帮您的吗？`,
      sender: 'owner',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const suggestions = [
    `它性格怎么样？`,
    `疫苗和绝育做了吗？`,
    `领养需要什么条件？`,
    `可以去线下看看它吗？`
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isTyping]);

  const handleSend = async (textOverride?: string) => {
    const text = textOverride || inputText;
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: text,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Initial bot message placeholder for streaming
    const botMsgId = (Date.now() + 1).toString();
    const history = messages.map(m => ({
      role: (m.sender === 'user' ? 'user' : 'model') as 'user' | 'model',
      parts: [{ text: m.text }]
    }));

    let hasStartedStreaming = false;

    await sendMessageStreamToGemini(pet, text, history, (chunkText) => {
      setIsTyping(false);
      setMessages(prev => {
        const otherMessages = prev.filter(m => m.id !== botMsgId);
        return [...otherMessages, {
          id: botMsgId,
          text: chunkText,
          sender: 'owner',
          timestamp: new Date(),
          isStreaming: true
        }];
      });
      hasStartedStreaming = true;
    });

    // Mark streaming as finished
    setMessages(prev => prev.map(m => m.id === botMsgId ? { ...m, isStreaming: false } : m));
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSend(suggestion);
  };

  return (
    <div className="flex flex-col h-screen bg-background-light">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl px-4 py-4 flex items-center justify-between border-b border-gray-100">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="size-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors">
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          {/* Shelter avatar placehold or removed if no avatar field in Shelter type. Using a generic icon or name initial if needed. 
                Since Shelter type definition in types.ts doesn't have avatar yet (only Users do), we might need to adjust or remove. 
                For now, let's use a placeholder icon. */
          }
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center border border-gray-100 text-primary font-bold">
                {pet.shelter.name[0]}
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 size-3.5 bg-primary rounded-full border-2 border-white shadow-sm"></div>
            </div>
            <div>
              <h2 className="font-bold text-sm text-text-main">{pet.shelter.name}</h2>
              <p className="text-[10px] text-primary font-bold flex items-center gap-1">
                <span className="size-1.5 bg-primary rounded-full animate-pulse"></span>
                在线回复中
              </p>
            </div>
          </div>
        </div>
        <button className="size-10 rounded-full hover:bg-gray-100 flex items-center justify-center">
          <span className="material-symbols-outlined text-gray-400">more_horiz</span>
        </button>
      </header>

      {/* Chat Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6 space-y-6 no-scrollbar">
        {messages.map((msg, idx) => (
          <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
            <div className={`flex items-end gap-2 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              {msg.sender === 'owner' && (
                <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center border border-gray-100 text-primary text-xs font-bold mb-1 shadow-sm">
                  {pet.shelter.name[0]}
                </div>
              )}
              <div className={`px-4 py-3 rounded-2xl text-[14px] leading-relaxed relative ${msg.sender === 'user'
                  ? 'bg-primary text-primary-content rounded-br-none shadow-glow font-medium'
                  : 'bg-white text-gray-800 rounded-bl-none shadow-soft border border-gray-50'
                }`}>
                {msg.text}
                {msg.isStreaming && <span className="inline-block w-1.5 h-4 ml-1 bg-primary/40 animate-pulse align-middle"></span>}
              </div>
            </div>
            <div className={`flex items-center gap-1 mt-1 px-1 ${msg.sender === 'user' ? 'mr-1' : 'ml-10'}`}>
              <span className="text-[9px] text-gray-400">
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
              {msg.sender === 'user' && (
                <span className="text-[9px] text-primary font-bold">已读</span>
              )}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex items-start gap-2 max-w-[85%]">
            <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center border border-gray-100 text-primary text-xs font-bold mb-1 shadow-sm">
              {pet.shelter.name[0]}
            </div>
            <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-none shadow-soft border border-gray-50 flex gap-1">
              <span className="size-1.5 bg-gray-300 rounded-full animate-bounce"></span>
              <span className="size-1.5 bg-gray-300 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="size-1.5 bg-gray-300 rounded-full animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}
      </div>

      {/* Quick Suggestions & Input */}
      <footer className="p-4 bg-white border-t border-gray-50 pb-8">
        {/* Suggestions */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar mb-4 -mx-1 px-1">
          {suggestions.map((s, i) => (
            <button
              key={i}
              onClick={() => handleSuggestionClick(s)}
              className="shrink-0 px-4 py-2 bg-gray-50 border border-gray-100 rounded-full text-xs font-medium text-gray-600 hover:bg-primary/10 hover:border-primary/20 hover:text-primary transition-all active:scale-95"
            >
              {s}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="flex items-center gap-2">
          <button className="size-11 flex items-center justify-center bg-gray-50 rounded-full text-gray-400 hover:text-primary transition-colors">
            <span className="material-symbols-outlined">mic</span>
          </button>

          <div className="flex-1 flex items-center gap-2 bg-gray-50 rounded-2xl px-4 py-1 border border-gray-100 focus-within:border-primary focus-within:bg-white transition-all shadow-inner">
            <input
              ref={inputRef}
              type="text"
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="打个招呼吧..."
              className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-3"
            />
            <button className="text-gray-400 hover:text-primary transition-colors">
              <span className="material-symbols-outlined">sentiment_satisfied</span>
            </button>
          </div>

          <button
            onClick={() => handleSend()}
            disabled={!inputText.trim() && !isTyping}
            className={`size-11 rounded-full flex items-center justify-center transition-all ${inputText.trim()
                ? 'bg-primary text-primary-content shadow-glow active:scale-90'
                : 'bg-gray-100 text-gray-300'
              }`}
          >
            <span className="material-symbols-outlined text-[20px] font-bold">
              {inputText.trim() ? 'send' : 'add'}
            </span>
          </button>
        </div>
      </footer>
    </div>
  );
};

export default ChatPage;
