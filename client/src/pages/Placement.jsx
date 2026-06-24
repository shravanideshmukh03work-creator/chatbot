import React from 'react';
import { TrendingUp, Users, Building2, Briefcase, Award, ArrowUpRight } from 'lucide-react';
import collegeData from '../data/collegeData.json';

const Placement = () => {
  const { stats: statsData, companies } = collegeData.placement;

  const stats = statsData.map(stat => ({
    ...stat,
    icon: stat.label === 'Placement Percentage' ? Briefcase :
          stat.label === 'Highest Package' ? TrendingUp :
          stat.label === 'Average Package' ? Award : Users
  }));

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="bg-blue-900 py-24 text-white text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-5xl font-extrabold mb-4">Placement Excellence</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">Bridging the gap between academia and industry. Our students are the preferred choice for top global organizations.</p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-white relative -mt-12 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-gray-100 flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300">
                <div className={`${stat.color} p-4 rounded-2xl text-white mb-6 group-hover:scale-110 transition-transform`}>
                  <stat.icon size={32} />
                </div>
                <div className="text-4xl font-extrabold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-500 font-bold uppercase tracking-wider text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recruiters Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-bold text-gray-900">Our Top Recruiters</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">We take pride in our strong industry connections, with over 500+ companies visiting our campus annually.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {companies.map((company, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 shadow-sm hover:shadow-md">
                <img src={company.logo} alt={company.name} className="h-10 object-contain" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories / Highlights */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold text-gray-900 leading-tight">Beyond Placement: Training & Development</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                The Career Development Cell (CDC) at Asthaj Institute doesn't just focus on jobs; we focus on careers. Our comprehensive training program starts from the first year, focusing on soft skills, technical proficiency, and personality development.
              </p>
              <div className="space-y-4">
                {[
                  'Weekly mock interviews with industry experts',
                  'Intensive coding bootcamps and hackathons',
                  'Soft skills and communication training',
                  'Resume building and LinkedIn optimization workshops',
                  'Dedicated internship portal for real-world exposure'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-3 text-gray-700 font-medium">
                    <ArrowUpRight size={20} className="text-blue-600" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <button className="px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg">
                View Detailed Report
              </button>
            </div>
            <div className="relative">
              <div className="bg-blue-900 rounded-[3rem] p-12 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-blue-500 rounded-full blur-[100px] opacity-20"></div>
                <h3 className="text-3xl font-bold mb-8 relative z-10">Placement Drive 2026</h3>
                <div className="space-y-8 relative z-10">
                  <div className="flex justify-between items-end border-b border-blue-800 pb-4">
                    <div className="text-blue-300">Total Offers</div>
                    <div className="text-3xl font-bold">1200+</div>
                  </div>
                  <div className="flex justify-between items-end border-b border-blue-800 pb-4">
                    <div className="text-blue-300">Dual Offers</div>
                    <div className="text-3xl font-bold">150+</div>
                  </div>
                  <div className="flex justify-between items-end border-b border-blue-800 pb-4">
                    <div className="text-blue-300">Dream Offers (₹10L+)</div>
                    <div className="text-3xl font-bold">300+</div>
                  </div>
                  <div className="flex justify-between items-end border-b border-blue-800 pb-4">
                    <div className="text-blue-300">New Recruiters</div>
                    <div className="text-3xl font-bold">45+</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Placement;
