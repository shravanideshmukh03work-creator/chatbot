import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, GraduationCap } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-16">
        {/* About Section */}
        <div className="space-y-8">
          <Link to="/" className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-blue-600 text-white shadow-lg">
              <GraduationCap size={32} />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-black tracking-tight leading-none">JAIPUR NATIONAL</span>
              <span className="text-xs font-bold text-blue-400 tracking-wider">INSTITUTE OF ENG.</span>
            </div>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed font-medium">
            Empowering the next generation of engineers with industry-aligned skills and practical innovation. Join JNIE for a future-ready career.
          </p>
          <div className="flex space-x-4 pt-2">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
              <a key={idx} href="#" className="p-3 bg-gray-800 rounded-xl hover:bg-blue-600 hover:scale-110 transition-all shadow-sm">
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-black mb-8 border-b-2 border-blue-600 pb-2 inline-block uppercase tracking-widest text-sm">Quick Links</h3>
          <ul className="space-y-4">
            {['Home', 'About Us', 'Admission', 'Courses & Fees', 'Placement', 'Contact'].map((link) => (
              <li key={link}>
                <Link to={link === 'Home' ? '/' : `/${link.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`} className="text-gray-400 hover:text-white transition-all flex items-center group font-bold">
                  <span className="mr-2 text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">›</span> {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Departments */}
        <div>
          <h3 className="text-lg font-black mb-8 border-b-2 border-blue-600 pb-2 inline-block uppercase tracking-widest text-sm">Departments</h3>
          <ul className="space-y-4">
            {['CSE', 'IT', 'Mechanical', 'Electrical'].map((dept) => (
              <li key={dept}>
                <Link to="/departments" className="text-gray-400 hover:text-white transition-all flex items-center group font-bold">
                  <span className="mr-2 text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">›</span> {dept} Engineering
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-black mb-8 border-b-2 border-blue-600 pb-2 inline-block uppercase tracking-widest text-sm">Contact Us</h3>
          <ul className="space-y-6">
            <li className="flex items-start space-x-4 text-gray-400 group">
              <div className="p-2 bg-gray-800 rounded-lg text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                <MapPin size={18} />
              </div>
              <span className="text-sm font-medium">123 Engineering Park, JNIE Campus, Jaipur, Rajasthan - 302001</span>
            </li>
            <li className="flex items-center space-x-4 text-gray-400 group">
              <div className="p-2 bg-gray-800 rounded-lg text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                <Phone size={18} />
              </div>
              <span className="text-sm font-medium">+91 141 234 5678</span>
            </li>
            <li className="flex items-center space-x-4 text-gray-400 group">
              <div className="p-2 bg-gray-800 rounded-lg text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                <Mail size={18} />
              </div>
              <span className="text-sm font-medium">info@jnie.edu.in</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs font-bold uppercase tracking-widest">
        <p>© 2026 Jaipur National Institute of Engineering. All rights reserved.</p>
        <div className="mt-6 md:mt-0 space-x-8">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
