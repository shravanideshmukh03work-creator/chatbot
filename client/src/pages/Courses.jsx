import React, { useState } from 'react';
import { Filter, Search, Download, Calculator, Info } from 'lucide-react';
import collegeData from '../data/collegeData.json';

const Courses = () => {
  const [activeTab, setActiveTab] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const { list: courses } = collegeData.courses;

  const filteredCourses = courses.filter(course => 
    (activeTab === 'All' || course.dept === activeTab || (activeTab === 'Other' && course.dept === 'All')) &&
    course.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="bg-blue-900 py-24 text-white text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-5xl font-extrabold mb-4">Courses & Fees</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">Explore our wide range of undergraduate, postgraduate, and doctoral programs with transparent fee structures.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[3rem] shadow-xl overflow-hidden border border-gray-100 p-8 md:p-12">
            {/* Filter and Search */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
              <div className="flex flex-wrap gap-2">
                {['All', 'CSE', 'IT', 'Mechanical', 'Electrical', 'Other'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-3 rounded-full font-bold transition-all ${
                      activeTab === tab 
                        ? 'bg-blue-600 text-white shadow-lg' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="relative w-full md:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search courses..."
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 text-black outline-none transition-all"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b-2 border-gray-100">
                    <th className="py-6 px-4 font-bold text-gray-900 uppercase tracking-wider text-sm">Course Name</th>
                    <th className="py-6 px-4 font-bold text-gray-900 uppercase tracking-wider text-sm">Department</th>
                    <th className="py-6 px-4 font-bold text-gray-900 uppercase tracking-wider text-sm text-center">Duration</th>
                    <th className="py-6 px-4 font-bold text-gray-900 uppercase tracking-wider text-sm text-center">Intake</th>
                    <th className="py-6 px-4 font-bold text-gray-900 uppercase tracking-wider text-sm text-right">Fee (per Sem)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredCourses.map((course) => (
                    <tr key={course.id} className="hover:bg-blue-50/50 transition-colors group">
                      <td className="py-6 px-4 font-bold text-gray-800 group-hover:text-blue-600 transition-colors">{course.name}</td>
                      <td className="py-6 px-4">
                        <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-bold">{course.dept}</span>
                      </td>
                      <td className="py-6 px-4 text-center text-gray-600">{course.duration}</td>
                      <td className="py-6 px-4 text-center text-gray-600">{course.intake}</td>
                      <td className="py-6 px-4 text-right font-bold text-blue-600">₹{course.fee}</td>
                    </tr>
                  ))}
                  {filteredCourses.length === 0 && (
                    <tr>
                      <td colSpan="5" className="py-12 text-center text-gray-500 font-medium">No courses found matching your criteria.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Footer Actions */}
            <div className="mt-12 pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex items-center text-gray-500 text-sm">
                <Info size={18} className="mr-2 text-blue-500" />
                <span>Fees are subject to change as per government norms.</span>
              </div>
              <div className="flex gap-4">
                <button className="flex items-center px-6 py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-black transition-all">
                  <Download size={18} className="mr-2" /> Fee Structure PDF
                </button>
                <button className="flex items-center px-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg">
                  <Calculator size={18} className="mr-2" /> Scholarship Calculator
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Courses;
