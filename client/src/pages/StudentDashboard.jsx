import React from 'react';
import Sidebar from '../components/Sidebar';
import ChatbotUI from '../components/ChatbotUI';
import { 
  Sparkles, 
  Search, 
  GitCompare, 
  Heart, 
  ArrowUpRight,
  Zap,
  CheckCircle2,
  Rocket
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem('userName') || 'Scholar';

  const quickStats = [
    { label: 'Colleges Explored', value: '12', icon: Search, color: 'text-blue-400' },
    { label: 'AI Matches', value: '5', icon: Sparkles, color: 'text-indigo-400' },
    { label: 'Wishlisted', value: '3', icon: Heart, color: 'text-red-400' },
    { label: 'Applications', value: '1', icon: Rocket, color: 'text-emerald-400' },
  ];

  return (
    <div className="min-h-screen bg-[#050505] flex text-white overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 ml-64 p-10 relative overflow-y-auto">
        {/* Background Glows */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] -z-10" />

        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-start mb-12">
            <div>
              <h1 className="text-5xl font-black tracking-tighter mb-3 leading-tight">
                Welcome back, <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">{userName}!</span>
              </h1>
              <p className="text-blue-100/40 font-bold uppercase text-xs tracking-widest flex items-center gap-2">
                <Zap className="w-4 h-4 text-blue-500 fill-blue-500" />
                Your academic journey is progressing well
              </p>
            </div>
            
            <div className="flex gap-4">
              <button 
                onClick={() => navigate('/college-finder')}
                className="bg-white/5 border border-white/10 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-2"
              >
                Find Colleges <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {quickStats.map((stat, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:bg-white/10 transition-all group">
                <stat.icon className={`w-6 h-6 ${stat.color} mb-4 group-hover:scale-110 transition-transform`} />
                <p className="text-3xl font-black mb-1">{stat.value}</p>
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Left Column: AI & Recommendations */}
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[2.5rem] p-8 shadow-2xl shadow-blue-500/20 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
                
                <h3 className="text-2xl font-black mb-4 relative z-10">Get AI-Powered Recommendations</h3>
                <p className="text-blue-100/70 font-medium text-sm mb-8 relative z-10 leading-relaxed">
                  Our advanced algorithm analyzes your profile to suggest the perfect colleges based on your budget and marks.
                </p>
                <button 
                  onClick={() => navigate('/ai-recommend')}
                  className="w-full bg-white text-blue-900 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl transform active:scale-[0.98] transition-all relative z-10"
                >
                  Start AI Match
                </button>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8">
                <h3 className="text-xl font-black mb-6 flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  Your Checklist
                </h3>
                <div className="space-y-4">
                  {[
                    { task: 'Complete Profile', done: true },
                    { task: 'Explore 5 Colleges', done: true },
                    { task: 'Shortlist 3 Options', done: false },
                    { task: 'Start Application', done: false },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4 p-4 bg-white/[0.02] border border-white/5 rounded-2xl">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${item.done ? 'bg-emerald-500 border-emerald-500' : 'border-white/10'}`}>
                        {item.done && <CheckCircle2 className="w-3 h-3 text-white" />}
                      </div>
                      <span className={`text-sm font-bold ${item.done ? 'text-white/40 line-through' : 'text-blue-100'}`}>{item.task}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Chatbot */}
            <div className="lg:col-span-2">
              <div className="h-[700px] bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl relative">
                <div className="absolute inset-0 bg-white/[0.01] pointer-events-none" />
                <ChatbotUI />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;
