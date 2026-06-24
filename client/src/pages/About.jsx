import React, { useState } from 'react';
import { Target, Eye, Award, CheckCircle2, ChevronDown, ChevronUp, Home, FlaskConical } from 'lucide-react';
import collegeData from '../data/collegeData.json';

const About = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { hostel, labs } = collegeData;

  const stats = [
    { label: 'Founded', value: '1998' },
    { label: 'Students', value: '5000+' },
    { label: 'Faculty', value: '250+' },
    { label: 'Courses', value: '15+' },
  ];

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="bg-blue-900 py-24 text-white text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-5xl font-extrabold mb-4">About Us</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">Discover the legacy, values, and commitment to excellence that define Asthaj Institute.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <img 
                src="/src/assets/college-hero.jpg" 
                alt="College Campus" 
                className="rounded-3xl shadow-2xl h-[400px] w-full object-cover"
              />
            </div>
            <div className="space-y-8">
              <h2 className="text-4xl font-bold text-gray-900">A Tradition of Academic Excellence</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                Established in 1998, Asthaj Institute of Engineering and Technology has grown to become one of the most prestigious educational institutions in the region. Our mission is to provide high-quality technical education and produce graduates who are not only technically competent but also socially responsible.
              </p>
              
              <div className={`overflow-hidden transition-all duration-500 ${isExpanded ? 'max-h-[1000px]' : 'max-h-0'}`}>
                <p className="text-gray-600 leading-relaxed text-lg pt-4">
                  Over the years, we have built state-of-the-art laboratories, modern classrooms, and a vast library to support our students' learning needs. Our faculty members are experts in their fields, dedicated to mentoring students and guiding them through their academic journey. We also maintain strong ties with the industry to ensure our curriculum remains relevant and our students have access to the best placement opportunities.
                </p>
              </div>

              <button 
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex items-center text-blue-600 font-bold hover:text-blue-700 transition-colors"
              >
                {isExpanded ? 'Read Less' : 'Read More'}
                {isExpanded ? <ChevronUp size={20} className="ml-2" /> : <ChevronDown size={20} className="ml-2" />}
              </button>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pt-8">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-3xl font-bold text-blue-600">{stat.value}</div>
                    <div className="text-gray-500 text-sm font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Vision */}
            <div className="bg-white p-12 rounded-3xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow group">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Target size={32} className="text-blue-600 group-hover:text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed text-lg italic">
                "To be a global leader in technical education, fostering innovation, research, and holistic development to create a sustainable and technologically advanced future."
              </p>
            </div>

            {/* Mission */}
            <div className="bg-white p-12 rounded-3xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow group">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Eye size={32} className="text-blue-600 group-hover:text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h3>
              <ul className="space-y-4">
                {[
                  'Provide world-class infrastructure and learning resources.',
                  'Foster a culture of research, innovation, and entrepreneurship.',
                  'Develop strong industry-academia partnerships for practical exposure.',
                  'Nurture ethical values and social responsibility in students.'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-3 text-gray-600 text-lg">
                    <CheckCircle2 size={24} className="text-blue-500 flex-shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Campus Facilities (Hostel & Labs) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Campus Facilities</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">Experience a vibrant campus life with world-class facilities designed for your growth.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-blue-50 p-10 rounded-[2.5rem] border border-blue-100 flex items-start space-x-6">
              <div className="bg-blue-600 p-4 rounded-2xl text-white">
                <Home size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-black text-blue-900 uppercase tracking-widest mb-4">Hostel Facilities</h3>
                <p className="text-blue-800 font-bold leading-relaxed">{hostel.text}</p>
              </div>
            </div>
            <div className="bg-gray-50 p-10 rounded-[2.5rem] border border-gray-100 flex items-start space-x-6">
              <div className="bg-gray-900 p-4 rounded-2xl text-white">
                <FlaskConical size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-black text-gray-900 uppercase tracking-widest mb-4">Modern Labs</h3>
                <p className="text-gray-600 font-bold leading-relaxed">{labs.text}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recognition */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-16">Accreditation & Recognition</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center opacity-70">
            <div className="flex flex-col items-center space-y-4">
              <Award size={64} className="text-blue-600" />
              <div className="font-bold text-gray-800">NBA Accredited</div>
            </div>
            <div className="flex flex-col items-center space-y-4">
              <Award size={64} className="text-blue-600" />
              <div className="font-bold text-gray-800">NAAC 'A+' Grade</div>
            </div>
            <div className="flex flex-col items-center space-y-4">
              <Award size={64} className="text-blue-600" />
              <div className="font-bold text-gray-800">ISO 9001:2015</div>
            </div>
            <div className="flex flex-col items-center space-y-4">
              <Award size={64} className="text-blue-600" />
              <div className="font-bold text-gray-800">AICTE Approved</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
