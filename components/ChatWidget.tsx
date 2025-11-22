import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, Minus, Terminal } from 'lucide-react';
import { streamChatResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

export const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'System online. I am your Corrosion Engineering Assistant. Ready to analyze specific scenarios or discuss material properties.', timestamp: Date.now() }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', text: inputValue, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }]
      }));

      const stream = await streamChatResponse(history, userMsg.text);
      
      let fullResponse = "";
      setMessages(prev => [...prev, { role: 'model', text: '', timestamp: Date.now() }]);
      
      for await (const chunk of stream) {
        fullResponse += chunk;
        setMessages(prev => {
            const newMessages = [...prev];
            const lastMsg = newMessages[newMessages.length - 1];
            if (lastMsg.role === 'model') {
                lastMsg.text = fullResponse;
            }
            return newMessages;
        });
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: 'Connection interrupted. Please verify API credentials.', timestamp: Date.now() }]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 group flex items-center justify-center w-14 h-14 bg-orange-600 hover:bg-orange-500 text-white rounded-full shadow-[0_0_30px_rgba(234,88,12,0.4)] transition-all hover:scale-110"
      >
        <MessageSquare size={24} className="group-hover:animate-pulse" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-[400px] h-[650px] max-w-[calc(100vw-32px)] max-h-[calc(100vh-100px)] flex flex-col bg-[#0B1120] border border-slate-700 rounded-2xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom-10 fade-in duration-300 ring-1 ring-white/10">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 cursor-pointer" onClick={() => setIsOpen(false)}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-orange-600 to-red-600 flex items-center justify-center shadow-lg">
            <Bot size={20} className="text-white" />
          </div>
          <div>
            <h3 className="font-bold text-white text-sm font-display tracking-wide">FIELD ASSISTANT</h3>
            <p className="text-[10px] text-orange-400 font-mono flex items-center gap-1.5 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              Gemini 2.5 Connected
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
            <button onClick={(e) => { e.stopPropagation(); setIsOpen(false); }} className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md transition-colors">
                <Minus size={16} />
            </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-grow overflow-y-auto p-5 space-y-5 bg-[#0B1120] custom-scrollbar">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl px-5 py-4 text-sm shadow-sm ${
              msg.role === 'user' 
                ? 'bg-slate-800 text-white rounded-br-none border border-slate-700' 
                : 'bg-[#020617] text-slate-300 rounded-bl-none border border-slate-800 shadow-inner'
            }`}>
              {msg.role === 'model' && (
                  <div className="flex items-center gap-2 mb-2 text-[10px] font-bold text-orange-500 uppercase tracking-wider opacity-70">
                      <Terminal size={10} />
                      AI Response
                  </div>
              )}
              {msg.text ? (
                  <div className="markdown-prose leading-relaxed">
                      {msg.text.split('\n').map((line, i) => (
                          line.trim() ? <p key={i} className="mb-2 last:mb-0">{line}</p> : <div key={i} className="h-2"/>
                      ))}
                  </div>
              ) : (
                  <div className="flex space-x-1 h-5 items-center">
                      <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse"></div>
                      <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse [animation-delay:0.2s]"></div>
                      <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse [animation-delay:0.4s]"></div>
                  </div>
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-slate-950 border-t border-slate-800">
        <div className="relative flex items-center bg-slate-900 border border-slate-700 rounded-xl focus-within:border-orange-500/50 focus-within:ring-1 focus-within:ring-orange-500/50 transition-all">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your query here..."
            className="w-full bg-transparent px-4 py-4 text-sm text-white placeholder-slate-600 focus:outline-none"
            disabled={isLoading}
            autoFocus
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !inputValue.trim()}
            className="mr-2 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-orange-600 disabled:opacity-0 disabled:cursor-not-allowed transition-all"
          >
            <Send size={18} />
          </button>
        </div>
        <div className="text-center mt-2">
            <span className="text-[10px] text-slate-600">AI can make mistakes. Verify important info.</span>
        </div>
      </div>
    </div>
  );
};