import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, X, Bot, User, Sparkles } from 'lucide-react';
import { askTravelAssistant } from '../lib/gemini';
import ReactMarkdown from 'react-markdown';

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([
    { role: 'bot', text: "Hello! I am your SkyBound Concierge. How can I assist with your travels today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    
    setIsTyping(true);
    const botResponse = await askTravelAssistant(userMsg);
    setIsTyping(false);
    
    setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-sky-500 rounded-full flex items-center justify-center shadow-2xl shadow-sky-500/40 hover:scale-110 transition-all z-50 group"
      >
        <Sparkles className="h-8 w-8 text-white group-hover:rotate-12 transition-transform" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-28 right-8 w-[90vw] md:w-[400px] h-[600px] max-h-[70vh] bg-[#0B1F3A] border border-white/10 rounded-[2rem] shadow-2xl z-50 flex flex-col overflow-hidden backdrop-blur-2xl"
          >
            <div className="p-6 bg-white/5 border-b border-white/10 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-sky-500/20 rounded-xl flex items-center justify-center">
                  <Bot className="h-6 w-6 text-sky-400" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">AI Concierge</h3>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                    <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">online</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${msg.role === 'bot' ? 'bg-sky-500/20 text-sky-400' : 'bg-white/10 text-white'}`}>
                      {msg.role === 'bot' ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                    </div>
                    <div className={`p-4 rounded-2xl text-sm leading-relaxed ${msg.role === 'bot' ? 'bg-white/5 text-gray-200 rounded-tl-none' : 'bg-sky-500 text-white rounded-tr-none shadow-lg shadow-sky-500/20'}`}>
                       <ReactMarkdown>{msg.text}</ReactMarkdown>
                    </div>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start gap-3">
                   <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center"><Bot className="h-4 w-4" /></div>
                   <div className="flex gap-1 items-center p-4 bg-white/5 rounded-2xl rounded-tl-none">
                      <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                      <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                      <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"></div>
                   </div>
                </div>
              )}
            </div>

            <div className="p-6 bg-white/5 border-t border-white/10">
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-2xl p-2 focus-within:border-sky-400 transition-all">
                <input 
                  type="text" 
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyPress={e => e.key === 'Enter' && handleSend()}
                  placeholder="How can I help you today?"
                  className="bg-transparent outline-none flex-1 px-3 text-sm text-white"
                />
                <button 
                  onClick={handleSend}
                  className="w-10 h-10 bg-sky-500 rounded-xl flex items-center justify-center hover:bg-sky-600 transition-all disabled:opacity-50"
                  disabled={!input.trim() || isTyping}
                >
                  <Send className="h-4 w-4 text-white" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
