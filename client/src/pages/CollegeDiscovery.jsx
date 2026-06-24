import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CollegeCard from '../components/CollegeCard';

const CollegeDiscovery = () => {
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    location: '',
    budget: '',
    marks: '',
    course: ''
  });

  const fetchColleges = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/colleges/search', { params: filters });
      setColleges(res.data);
    } catch (error) {
      console.error('Error fetching colleges:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchColleges();
  }, []);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
              College Discovery
            </h1>
            <p className="text-gray-400 mt-2 text-lg">Find the best institution for your future.</p>
          </div>
          <div className="flex gap-4">
            <button className="bg-white/5 px-6 py-3 rounded-xl border border-white/10 hover:bg-white/10 transition-all flex items-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Admission Alerts
            </button>
          </div>
        </div>

        {/* Filter Section */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 mb-12 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="space-y-2">
              <label className="text-xs uppercase font-bold text-gray-400 tracking-wider">Location</label>
              <input 
                name="location"
                type="text" 
                placeholder="Search city..." 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-all"
                value={filters.location}
                onChange={handleFilterChange}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase font-bold text-gray-400 tracking-wider">Max Fees (Budget)</label>
              <input 
                name="budget"
                type="number" 
                placeholder="e.g. 500000" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-all"
                value={filters.budget}
                onChange={handleFilterChange}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase font-bold text-gray-400 tracking-wider">Course Interest</label>
              <input 
                name="course"
                type="text" 
                placeholder="e.g. B.Tech" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-all"
                value={filters.course}
                onChange={handleFilterChange}
              />
            </div>
            <div className="flex items-end">
              <button 
                onClick={fetchColleges}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-blue-500/20"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>

        {/* Results Section */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {colleges.length > 0 ? (
              colleges.map(college => (
                <CollegeCard key={college._id} college={college} />
              ))
            ) : (
              <div className="col-span-full text-center py-20 text-gray-500">
                No colleges found matching your criteria.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CollegeDiscovery;
