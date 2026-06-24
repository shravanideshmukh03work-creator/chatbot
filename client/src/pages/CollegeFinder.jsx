import React, { useState, useEffect } from 'react';
import FilterPanel from '../components/FilterPanel';
import CollegeCard from '../components/CollegeCard';
import api from '../services/api';
import { Search, GraduationCap } from 'lucide-react';

const CollegeFinder = () => {
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    location: '',
    course: '',
    budget: 25
  });

  const [wishlist, setWishlist] = useState([]);
  const [compareList, setCompareList] = useState(JSON.parse(localStorage.getItem('compareList') || '[]'));

  const fetchWishlist = async () => {
    try {
      const res = await api.get('/colleges/wishlist');
      setWishlist(res.data);
    } catch (err) {
      console.error('Error fetching wishlist:', err);
    }
  };

  const fetchColleges = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.search) params.append('name', filters.search);
      if (filters.location) params.append('city', filters.location);
      if (filters.course) params.append('course', filters.course);
      params.append('maxFees', filters.budget * 100000); // Convert L to absolute

      const res = await api.get(`/colleges/search?${params.toString()}`);
      setColleges(res.data);
    } catch (err) {
      console.error('Error fetching colleges:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchColleges();
    fetchWishlist();
  }, []);

  const handleWishlist = async (college) => {
    try {
      await api.post(`/colleges/wishlist/${college._id}`);
      fetchWishlist(); // Refresh wishlist state
    } catch (err) {
      console.error('Wishlist toggle error:', err);
    }
  };

  const handleCompare = (college) => {
    const exists = compareList.find(c => c._id === college._id);
    let newCompare;
    if (exists) {
      newCompare = compareList.filter(c => c._id !== college._id);
    } else {
      if (compareList.length >= 3) {
        alert('You can compare up to 3 colleges at a time.');
        return;
      }
      newCompare = [...compareList, college];
    }
    setCompareList(newCompare);
    localStorage.setItem('compareList', JSON.stringify(newCompare));
  };

  return (
    <div className="pt-20 bg-gray-50 min-h-screen">
      {/* Page Header */}
      <section className="bg-blue-900 py-24 text-white text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-5xl font-extrabold mb-4 flex items-center justify-center">
            <GraduationCap size={48} className="mr-4 text-blue-400" /> College Finder
          </h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">Discover the perfect institution for your future career. Filter by location, budget, and courses.</p>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Filters */}
          <div className="lg:col-span-1">
            <FilterPanel 
              filters={filters} 
              setFilters={setFilters} 
              onApply={fetchColleges} 
            />
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Search Results</h2>
                <p className="text-gray-500 font-medium">Showing top matches for your criteria</p>
              </div>
              <div className="text-right">
                <div className="text-4xl font-black text-blue-600 tracking-tight">{colleges.length}</div>
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Institutions Found</div>
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="h-80 bg-white rounded-[2.5rem] shadow-sm animate-pulse" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {colleges.map(college => (
                  <CollegeCard 
                    key={college._id} 
                    college={college}
                    onWishlist={handleWishlist}
                    onCompare={handleCompare}
                    isWishlisted={wishlist.some(c => c.collegeId === college._id)}
                    isComparing={compareList.some(c => c._id === college._id)}
                  />
                ))}
                {colleges.length === 0 && (
                  <div className="col-span-full py-24 bg-white rounded-[3rem] border border-dashed border-gray-200 text-center">
                    <Search size={64} className="mx-auto text-gray-200 mb-6" />
                    <p className="text-gray-400 font-bold text-xl uppercase tracking-widest">No colleges match your filters</p>
                    <button 
                      onClick={() => setFilters({ search: '', location: '', course: '', budget: 50 })}
                      className="mt-6 text-blue-600 font-bold hover:underline"
                    >
                      Clear all filters
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default CollegeFinder;
