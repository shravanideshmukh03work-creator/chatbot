import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, Lock, Sparkles } from 'lucide-react';
import { auth } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { cleanResponse } from '../utils/formatUtils';

const ChatbotUI = () => {
  const { user, googleLogin } = useAuth();
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I am your JNIE Smart Assistant. I can help you with Admissions, Courses, Fees, and College Recommendations. How can I assist you today?", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages, isTyping]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!user || !input.trim() || isTyping) return;

    const userText = input.trim();
    const userMsg = { id: Date.now(), text: userText, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const token = await auth.currentUser.getIdToken();
      const response = await fetch("http://localhost:5000/api/chatbot", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ message: userText })
      });

      if (!response.ok) {
        throw new Error("API call failed");
      }

      const data = await response.json();
      const botMsg = { 
        id: Date.now() + 1, 
        text: cleanResponse(data.reply) || "Please try again later.", 
        sender: 'bot'
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      console.error('Chatbot API Error:', err);
      const errorMsg = { 
        id: Date.now() + 1, 
        text: "Please try again later.", 
        sender: 'bot' 
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white font-sans relative">
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6 bg-[#F8FAFC]">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}
          >
            <div 
              className={`max-w-[85%] px-5 py-3.5 rounded-[1.5rem] text-sm font-bold shadow-sm ${
                msg.sender === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-none' 
                  : 'bg-white text-gray-800 rounded-tl-none border border-gray-100'
              }`}
            >
              <div className="whitespace-pre-line leading-relaxed">
                {msg.text}
              </div>
            </div>
            <span className="mt-2 text-[9px] font-black text-gray-400 uppercase tracking-widest px-2">
              {msg.sender === 'user' ? 'You' : 'Assistant'}
            </span>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex flex-col items-start animate-pulse">
            <div className="bg-white border border-gray-100 px-5 py-3.5 rounded-[1.5rem] rounded-tl-none shadow-sm">
              <div className="flex space-x-1">
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:-.3s]"></div>
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:-.5s]"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input area / Overlay */}
      <div className="relative p-5 bg-white border-t border-gray-100 shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.05)]">
        {!user ? (
          <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px] z-10 flex items-center justify-center p-4">
            <div className="bg-white border border-gray-100 p-4 rounded-2xl shadow-xl flex items-center space-x-4 animate-in zoom-in duration-300">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                <Lock size={20} />
              </div>
              <div>
                <p className="text-[11px] font-black text-gray-900 uppercase tracking-widest mb-1">Please login first to use chatbot</p>
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                  🔒 Login to use this feature
                </p>
              </div>
            </div>
          </div>
        ) : null}

        <form onSubmit={handleSend} className="flex items-center space-x-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={user ? "Ask JNIE Assistant..." : "Please login first..."}
            disabled={!user || isTyping}
            className="flex-1 p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm text-gray-900 font-medium transition-all disabled:opacity-50"
          />
          <button 
            type="submit" 
            disabled={!user || !input.trim() || isTyping}
            className="bg-blue-600 text-white p-4 rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 active:scale-95 disabled:opacity-50 disabled:scale-100"
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatbotUI;
