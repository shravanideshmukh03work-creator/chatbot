import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const PublicWebsite = () => {
  const [modules, setModules] = useState([]);

  useEffect(() => {
    // Fetch some public data if needed
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <nav className="bg-blue-900 text-white p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Dept. of Technical Education</h1>
          <div className="space-x-4">
            <Link to="/" className="hover:text-gray-300">Home</Link>
            <Link to="/login" className="bg-yellow-500 text-blue-900 px-4 py-2 rounded hover:bg-yellow-400 font-semibold">Login</Link>
          </div>
        </div>
      </nav>

      <header className="bg-blue-800 text-white py-20 text-center">
        <h2 className="text-4xl font-bold mb-4">Empowering Future Innovators</h2>
        <p className="text-xl">Government of State - Technical Education Portal</p>
      </header>

      <section className="container mx-auto py-12 px-4">
        <h3 className="text-3xl font-bold text-center mb-10 text-gray-800">Leadership</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Hon'ble Minister", name: "Shri. A. Minister", role: "Minister of Tech Education" },
            { title: "Secretary", name: "Dr. B. Secretary", role: "Principal Secretary" },
            { title: "Director", name: "Mr. C. Director", role: "Director of Technical Education" }
          ].map((leader, idx) => (
            <div key={idx} className="bg-white p-6 rounded-lg shadow-lg text-center border-t-4 border-blue-600">
              <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl">👤</div>
              <h4 className="text-xl font-bold text-gray-800">{leader.name}</h4>
              <p className="text-blue-600 font-semibold">{leader.title}</p>
              <p className="text-gray-500">{leader.role}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-gray-800 text-white py-6 text-center">
        <p>© 2026 Department of Technical Education. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default PublicWebsite;