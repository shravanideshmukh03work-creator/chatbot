import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, Globe, Settings, Zap, CheckCircle2, Star, Quote } from 'lucide-react';
import DepartmentCard from '../components/DepartmentCard';
import collegeData from '../data/collegeData.json';

const Home = () => {
  const { departments: deptData } = collegeData;
  const departments = deptData.map(dept => ({
    ...dept,
    icon: dept.slug === 'cse' ? Cpu :
          dept.slug === 'it' ? Globe :
          dept.slug === 'mechanical' ? Settings : Zap
  }));

  const testimonials = [
    { name: 'Rahul Sharma', role: 'CSE Student', text: 'The faculty and placement opportunities at JNIE are exceptional. I got placed in a top MNC with a great package.' },
    { name: 'Priya Verma', role: 'IT Alumna', text: 'The practical exposure I received during my 4 years helped me transition smoothly into the professional world.' },
    { name: 'Anil Kumar', role: 'Mechanical Student', text: 'State-of-the-art labs and supportive mentors made my engineering journey truly memorable.' },
  ];

  return (
    <div className="flex flex-col">
      {/* 1. Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden text-white">
        {/* Hero Background Image */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/src/assets/college-hero.jpg')" }}
        >
          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-900/60 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-24">
          <div className="max-w-3xl space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center space-x-2 bg-blue-700/40 border border-blue-400/30 px-4 py-2 rounded-full text-sm font-bold backdrop-blur-sm">
              <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
              <span>Admissions Open for 2026-27</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black leading-tight drop-shadow-lg">
              Jaipur National Institute <br />
              <span className="text-blue-400">Of Engineering</span>
            </h1>
            <p className="text-2xl text-blue-50/90 font-bold leading-relaxed max-w-2xl drop-shadow-md">
              Shaping Future Engineers through innovation, excellence, and practical learning.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="/register-now" className="px-10 py-5 bg-blue-600 text-white font-black rounded-2xl hover:bg-blue-700 transition-all flex items-center justify-center group shadow-2xl">
                Register Now <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/fees-structure" className="px-10 py-5 bg-white/10 border-2 border-white/30 text-white font-black rounded-2xl hover:bg-white/20 backdrop-blur-md transition-all flex items-center justify-center shadow-xl">
                Fees Structure
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. About Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img 
                src="/src/assets/college-hero.jpg" 
                alt="College Campus" 
                className="rounded-3xl shadow-2xl z-10 relative border-8 border-gray-50 h-[500px] w-full object-cover"
              />
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-blue-600 rounded-3xl -z-0 hidden md:block shadow-2xl"></div>
              <div className="absolute top-12 left-12 bg-white p-8 rounded-2xl shadow-2xl z-20 hidden md:block border border-gray-100">
                <div className="text-5xl font-black text-blue-600 mb-1 italic">25+</div>
                <div className="text-gray-900 font-black uppercase tracking-widest text-xs">Years of Excellence</div>
              </div>
            </div>
            <div className="space-y-8">
              <div className="text-blue-600 font-black tracking-[0.2em] uppercase text-sm">About JNIE</div>
              <h2 className="text-5xl font-black text-gray-900 leading-tight">Empowering Minds Through Quality Education</h2>
              <p className="text-gray-600 leading-relaxed text-xl font-medium">
                Jaipur National Institute of Engineering (JNIE) has been at the forefront of technical education for over two decades. We believe in holistic development, combining academic rigor with practical exposure.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {['Accredited by NBA & NAAC', 'Industry-aligned Curriculum', '100% Placement Assistance', 'Expert Research Faculty'].map((item) => (
                  <li key={item} className="flex items-center space-x-3 text-gray-800 bg-gray-50 p-4 rounded-xl border border-gray-100 font-bold">
                    <CheckCircle2 size={24} className="text-blue-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/about" className="inline-flex items-center text-blue-600 font-black hover:text-blue-700 transition-colors pt-6 text-lg uppercase tracking-wider">
                Read More About Us <ArrowRight size={24} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Departments Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
            <div className="text-blue-600 font-black tracking-[0.2em] uppercase text-sm">Our Academic Excellence</div>
            <h2 className="text-5xl font-black text-gray-900">Departments & Specializations</h2>
            <p className="text-gray-600 text-xl font-medium">Explore our diverse range of engineering departments, each equipped with world-class facilities and expert mentorship.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {departments.map((dept) => (
              <DepartmentCard key={dept.title} {...dept} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Placement Highlights */}
      <section className="py-24 bg-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-center">
            <div className="lg:col-span-1 space-y-10 text-center lg:text-left">
              <h2 className="text-5xl font-black text-gray-900">Career & Placement</h2>
              <p className="text-gray-600 text-xl font-medium">Our graduates are hired by the world's most innovative companies.</p>
              <div className="pt-4 space-y-10">
                <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100 shadow-sm inline-block w-full">
                  <div className="text-6xl font-black text-blue-600">₹12 LPA</div>
                  <div className="text-gray-900 font-black mt-2 uppercase tracking-widest text-sm">Average Package</div>
                </div>
                <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-sm inline-block w-full">
                  <div className="text-6xl font-black text-gray-900">500+</div>
                  <div className="text-gray-900 font-black mt-2 uppercase tracking-widest text-sm">Top Recruiters</div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-2 grid grid-cols-2 gap-8 bg-gray-50 p-12 rounded-[3rem] border border-gray-100">
              {[
                'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
                'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg',
                'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
                'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg',
              ].map((logo, idx) => (
                <div key={idx} className="bg-white p-8 rounded-2xl flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-500 shadow-sm hover:shadow-xl hover:scale-110">
                  <img src={logo} alt="Company Logo" className="h-10 object-contain" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Testimonials */}
      <section className="py-24 bg-blue-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-5xl font-black mb-4">What Our Students Say</h2>
            <div className="flex justify-center space-x-2">
              {[...Array(5)].map((_, i) => <Star key={i} size={28} fill="currentColor" className="text-yellow-400" />)}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-md p-10 rounded-[2.5rem] border border-white/20 relative group hover:bg-white/20 transition-all duration-300 shadow-2xl">
                <Quote className="absolute top-8 right-10 text-blue-400 opacity-20" size={64} />
                <p className="text-xl text-blue-50 italic mb-10 relative z-10 leading-relaxed font-medium">"{t.text}"</p>
                <div className="flex items-center space-x-5">
                  <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center font-black text-white text-2xl shadow-lg">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="font-black text-xl tracking-tight">{t.name}</div>
                    <div className="text-blue-300 font-bold uppercase tracking-widest text-xs">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
