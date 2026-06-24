import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Search, 
  Sparkles, 
  GitCompare, 
  Heart, 
  User, 
  LogOut,
  ChevronRight
} from 'lucide-react';

const Sidebar = () => {
  const navigate = useNavigate();
  const userRole = localStorage.getItem('role');

  const menuItems = [
    { name: 'Dashboard', path: userRole === 'admin' ? '/admin' : '/student', icon: LayoutDashboard },
    { name: 'College Finder', path: '/college-finder', icon: Search },
    { name: 'AI Recommend', path: '/ai-recommend', icon: Sparkles },
    { name: 'Compare', path: '/compare', icon: GitCompare },
    { name: 'Wishlist', path: '/wishlist', icon: Heart },
    { name: 'Profile', path: '/profile', icon: User },
  ];

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-blue-950 to-indigo-950 text-white flex flex-col z-50 border-r border-white/10">
      <div className="p-8">
        <h1 className="text-2xl font-black tracking-tighter bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
          SMART COLLEGE
        </h1>
        <p className="text-[10px] uppercase tracking-[0.2em] text-blue-300/50 font-bold mt-1">
          Assistant Portal
        </p>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-300 group
              ${isActive 
                ? 'bg-gradient-to-r from-blue-600/20 to-indigo-600/20 text-white border border-white/10 shadow-lg shadow-blue-500/10' 
                : 'text-blue-100/50 hover:bg-white/5 hover:text-white'
              }
            `}
          >
            {({ isActive }) => (
              <>
                <div className="flex items-center gap-3">
                  <item.icon className={`w-5 h-5 transition-colors duration-300 ${isActive ? 'text-blue-400' : 'group-hover:text-blue-300'}`} />
                  <span className="font-semibold text-sm tracking-wide">{item.name}</span>
                </div>
                <ChevronRight className={`w-4 h-4 opacity-0 transition-all duration-300 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0`} />
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 mt-auto">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-4 rounded-2xl text-red-400 hover:bg-red-500/10 transition-all duration-300 font-bold text-sm tracking-wide border border-transparent hover:border-red-500/20"
        >
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
