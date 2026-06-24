import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, User as UserIcon, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  const publicLinks = [
    { name: 'Home', path: '/' },
    { name: 'Fees Structure', path: '/fees-structure' },
    { name: 'Admission', path: '/admission' },
    { name: 'Career Advisor', path: '/career-advisor', badge: 'AI Powered' },
  ];

  const links = publicLinks;

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg py-2' : 'bg-white/95 backdrop-blur-md py-4'}`}>
      <div className="max-w-[95%] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          {/* Logo - Force Large & Visible */}
          <Link to="/" className="flex items-center flex-shrink-0">
            <img 
              src="/src/assets/college-logo.png" 
              alt="JNIE Logo" 
              className="h-20 md:h-24 w-auto object-contain" 
              style={{ minWidth: "220px", display: "block" }}
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-6">
            <div className="flex items-center space-x-5 mr-6">
              {links.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-[11px] font-black uppercase tracking-widest transition-all hover:text-blue-600 relative ${
                    location.pathname === link.path 
                      ? 'text-blue-600' 
                      : 'text-gray-500'
                  }`}
                >
                  {link.name}
                  {link.badge && (
                    <span className="absolute -top-4 -right-10 bg-blue-600 text-white text-[7px] px-2 py-0.5 rounded-full whitespace-nowrap font-black uppercase tracking-tighter shadow-sm border border-white/20">
                      {link.badge}
                    </span>
                  )}
                </Link>
              ))}
            </div>

            {/* User Actions */}
            <div className="flex items-center space-x-6">
              {user ? (
                <div className="flex items-center space-x-4">
                  <div className="flex flex-col items-end">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Authenticated</span>
                    <span className="text-xs font-black text-gray-900 uppercase tracking-tighter">{user.displayName || user.email}</span>
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="p-3 bg-gray-50 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all border border-gray-100 group"
                    title="Logout"
                  >
                    <LogOut size={20} className="group-hover:rotate-12 transition-transform" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <Link 
                    to="/login" 
                    className="px-6 py-3 text-sm font-black text-gray-500 uppercase tracking-widest hover:text-blue-600 transition-colors"
                  >
                    Login
                  </Link>
                  <Link 
                    to="/register" 
                    className="px-6 py-3 bg-blue-600 text-white text-sm font-black rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-500/20 transition-all uppercase tracking-widest"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white shadow-2xl absolute top-full left-0 w-full animate-in slide-in-from-top duration-300 border-t border-gray-100 overflow-y-auto max-h-[80vh]">
          <div className="px-4 pt-4 pb-8 space-y-2">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-black uppercase tracking-widest transition-colors ${
                  location.pathname === link.path ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span>{link.name}</span>
                {link.badge && (
                  <span className="bg-blue-100 text-blue-600 text-[8px] px-2 py-0.5 rounded-full">
                    {link.badge}
                  </span>
                )}
              </Link>
            ))}
            
            <div className="pt-4 mt-4 border-t border-gray-100">
              {user ? (
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 px-4 py-2 bg-gray-50 rounded-xl">
                    <UserIcon size={20} className="text-blue-600" />
                    <span className="text-sm font-bold text-gray-700 truncate">{user.displayName || user.email}</span>
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="w-full text-center py-3 text-red-600 font-black uppercase tracking-widest text-sm bg-red-50 rounded-xl"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link 
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="w-full flex items-center justify-center space-x-2 bg-blue-600 text-white py-4 rounded-xl hover:bg-blue-700 transition-all font-black uppercase tracking-widest text-sm shadow-lg shadow-blue-500/20"
                >
                  <LogIn size={18} />
                  <span>Login / Register</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
