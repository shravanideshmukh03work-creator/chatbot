import React from 'react';
import Sidebar from '../components/Sidebar';
import { User, Mail, ShieldCheck, LogOut, Settings, Bell, Heart, GitCompare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const navigate = useNavigate();
  const userEmail = localStorage.getItem('userEmail') || 'student@example.com';
  const userName = localStorage.getItem('userName') || 'Scholar';
  const userRole = localStorage.getItem('role') || 'student';
  const wishlistCount = JSON.parse(localStorage.getItem('wishlist') || '[]').length;
  const compareCount = JSON.parse(localStorage.getItem('compareList') || '[]').length;

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#050505] flex text-white">
      <Sidebar />
      
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h1 className="text-5xl font-black tracking-tighter mb-4">
              Your <span className="text-blue-500">Profile</span>
            </h1>
            <p className="text-blue-100/40 font-semibold tracking-wide uppercase text-xs">
              Manage your account and preferences
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <div className="bg-white/10 backdrop-blur-2xl border border-white/15 rounded-[2.5rem] p-8 text-center shadow-2xl">
                <div className="relative inline-block mb-6">
                  <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center border-4 border-white/10 shadow-2xl">
                    <User className="w-16 h-16 text-white" />
                  </div>
                  <div className="absolute bottom-0 right-0 p-2 bg-emerald-500 rounded-full border-4 border-[#050505] shadow-lg">
                    <ShieldCheck className="w-4 h-4 text-white" />
                  </div>
                </div>
                <h2 className="text-2xl font-black tracking-tight mb-1 capitalize">{userName}</h2>
                <p className="text-blue-300/50 font-bold text-xs uppercase tracking-widest mb-2">{userRole}</p>
                <p className="text-blue-300/20 font-bold text-[10px] uppercase tracking-widest mb-8">Verified Account</p>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/5">
                    <Mail className="w-4 h-4 text-blue-400" />
                    <span className="text-sm font-bold truncate">{userEmail}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-2 space-y-8">
              <div className="grid grid-cols-2 gap-6">
                <div 
                  onClick={() => navigate('/wishlist')}
                  className="bg-white/5 border border-white/10 rounded-[2rem] p-8 cursor-pointer hover:bg-white/10 transition-all group"
                >
                  <Heart className="w-8 h-8 text-red-500 mb-4 group-hover:scale-110 transition-transform" />
                  <p className="text-3xl font-black mb-1">{wishlistCount}</p>
                  <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Saved Colleges</p>
                </div>
                <div 
                  onClick={() => navigate('/compare')}
                  className="bg-white/5 border border-white/10 rounded-[2rem] p-8 cursor-pointer hover:bg-white/10 transition-all group"
                >
                  <GitCompare className="w-8 h-8 text-blue-500 mb-4 group-hover:scale-110 transition-transform" />
                  <p className="text-3xl font-black mb-1">{compareCount}</p>
                  <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Comparison List</p>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-10">
                <h3 className="text-xl font-black mb-8 flex items-center gap-3">
                  <Settings className="w-5 h-5 text-blue-500" />
                  Account Settings
                </h3>
                
                <div className="space-y-4">
                  {[
                    { icon: Bell, label: 'Notifications', value: 'Enabled' },
                    { icon: ShieldCheck, label: 'Privacy Mode', value: 'Standard' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-5 bg-white/[0.02] border border-white/5 rounded-2xl hover:bg-white/5 transition-all">
                      <div className="flex items-center gap-4">
                        <item.icon className="w-5 h-5 text-blue-400/50" />
                        <span className="font-bold text-blue-100">{item.label}</span>
                      </div>
                      <span className="text-xs font-black uppercase tracking-widest text-blue-400">{item.value}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={handleLogout}
                  className="w-full mt-10 flex items-center justify-center gap-3 p-5 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-300 font-black text-sm uppercase tracking-[0.2em]"
                >
                  <LogOut className="w-5 h-5" />
                  Sign Out of Account
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;
