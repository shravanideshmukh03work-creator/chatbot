import React from 'react';
import { Search, MapPin, DollarSign, BookOpen, Star, SlidersHorizontal } from 'lucide-react';

const FilterPanel = ({ filters, setFilters, onApply }) => {
  const locations = ['Delhi', 'Mumbai', 'Bangalore', 'Pune', 'Hyderabad', 'Chennai'];
  const courses = ['B.Tech', 'M.Tech', 'MBA', 'MBBS', 'B.Arch', 'BBA'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-xl sticky top-28">
      <div className="flex items-center gap-2 mb-8 text-gray-900">
        <SlidersHorizontal className="w-5 h-5 text-blue-600" />
        <h2 className="text-xl font-bold tracking-tight">Filters</h2>
      </div>

      <div className="space-y-8">
        {/* Search Input */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Search</label>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              name="search"
              placeholder="College name..."
              value={filters.search}
              onChange={handleChange}
              className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-3 pl-11 pr-4 text-gray-900 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
            />
          </div>
        </div>

        {/* Location Filter */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Location</label>
          <div className="relative">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <select
              name="location"
              value={filters.location}
              onChange={handleChange}
              className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-3 pl-11 pr-4 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all appearance-none cursor-pointer"
            >
              <option value="">All Locations</option>
              {locations.map(loc => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Course Filter */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Course</label>
          <div className="relative">
            <BookOpen className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <select
              name="course"
              value={filters.course}
              onChange={handleChange}
              className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-3 pl-11 pr-4 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all appearance-none cursor-pointer"
            >
              <option value="">All Courses</option>
              {courses.map(course => (
                <option key={course} value={course}>{course}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Budget Filter */}
        <div className="space-y-4">
          <label className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">
            Max Budget <span>₹{filters.budget}L</span>
          </label>
          <input
            type="range"
            name="budget"
            min="1"
            max="50"
            step="1"
            value={filters.budget}
            onChange={handleChange}
            className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
          <div className="flex justify-between text-[10px] text-gray-400 font-bold uppercase tracking-widest">
            <span>₹1L</span>
            <span>₹50L</span>
          </div>
        </div>

        <button
          onClick={onApply}
          className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-sm uppercase tracking-wider shadow-lg hover:bg-blue-700 active:scale-[0.98] transition-all duration-300"
        >
          Apply Filters
        </button>
      </div>
    </div>
  );
};

export default FilterPanel;
