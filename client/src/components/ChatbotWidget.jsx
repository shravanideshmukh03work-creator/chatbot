import React, { useState } from 'react';
import { Bot, X, MessageSquare, User, LogIn, Lock, Mail, LogOut } from 'lucide-react';
import ChatbotUI from './ChatbotUI';
import ChatAuth from './ChatAuth';
import { useAuth } from '../context/AuthContext';

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100] font-sans">
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 bg-blue-600 text-white rounded-full shadow-[0_8px_30px_rgb(37,99,235,0.4)] flex items-center justify-center hover:bg-blue-700 hover:scale-110 transition-all duration-300 animate-bounce group border-4 border-white"
        >
          <Bot size={32} className="group-hover:rotate-12 transition-transform" />
          {!user && (
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full border-2 border-white flex items-center justify-center">
              <Lock size={10} className="text-white" />
            </div>
          )}
        </button>
      )}

      {/* Chatbot Popup */}
      {isOpen && (
        <div className="bg-white w-[400px] h-[640px] rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.15)] overflow-hidden flex flex-col border border-gray-100 animate-in fade-in zoom-in slide-in-from-bottom-10 duration-300">
          {/* Header */}
          <div className="bg-blue-600 p-6 text-white flex justify-between items-center shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="flex items-center space-x-4 relative z-10">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg transform -rotate-6 overflow-hidden p-1">
                <img src="/src/assets/college-logo.png" alt="JNIE Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <div className="font-black text-xl leading-none">JNIE Assistant</div>
                <div className="text-[10px] font-bold text-blue-100 uppercase tracking-widest mt-1.5 flex items-center">
                  <span className={`w-2 h-2 rounded-full mr-2 ${user ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`}></span>
                  {user ? 'Online Now' : 'Login to use JNIE Assistant'}
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-1 relative z-10">
              {user && (
                <button 
                  onClick={handleLogout}
                  className="p-2 hover:bg-white/20 rounded-xl transition-all"
                  title="Logout"
                >
                  <LogOut size={20} />
                </button>
              )}
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/20 rounded-xl transition-all"
              >
                <X size={24} />
              </button>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-hidden relative bg-gray-50/30">
            <ChatbotUI />
          </div>

          {/* Footer branding */}
          <div className="p-4 bg-white border-t border-gray-100 flex justify-center items-center space-x-2">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Powered by JNIE Tech</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatbotWidget;
