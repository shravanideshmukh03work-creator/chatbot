import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import CollegeCard from '../components/CollegeCard';
import { Heart, GitCompare, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const [compareList, setCompareList] = useState(JSON.parse(localStorage.getItem('compareList') || '[]'));
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const res = await api.get('/colleges/wishlist');
        // Transform Firestore structure back to what CollegeCard expects if needed
        const items = res.data.map(item => ({
          ...item,
          _id: item.collegeId, // Map collegeId back to _id for card compatibility
          name: item.collegeName
        }));
        setWishlist(items);
      } catch (err) {
        console.error('Error fetching wishlist:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchWishlist();
  }, []);

  const removeFromWishlist = async (college) => {
    try {
      await api.post(`/colleges/wishlist/${college._id}`);
      setWishlist(wishlist.filter(c => c._id !== college._id));
    } catch (err) {
      console.error('Error removing from wishlist:', err);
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
    <div className="min-h-screen bg-[#050505] flex text-white">
      <Sidebar />
      
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h1 className="text-5xl font-black tracking-tighter mb-4 flex items-center gap-4">
                Your <span className="text-blue-500">Wishlist</span>
                <Heart className="w-10 h-10 text-red-500/50 fill-red-500/20" />
              </h1>
              <p className="text-blue-100/40 font-semibold tracking-wide uppercase text-xs">
                Your shortlisted future destinations
              </p>
            </div>
            
            {wishlist.length > 0 && (
              <button 
                onClick={() => navigate('/compare')}
                className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-6 py-3 rounded-2xl transition-all font-bold text-sm uppercase tracking-widest"
              >
                <GitCompare className="w-4 h-4 text-blue-400" />
                Quick Compare ({compareList.length})
              </button>
            )}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-80 bg-white/5 rounded-3xl animate-pulse" />
              ))}
            </div>
          ) : wishlist.length === 0 ? (
            <div className="bg-white/5 border border-white/10 rounded-[2.5rem] py-32 text-center">
              <Heart className="w-16 h-16 text-white/10 mx-auto mb-6" />
              <p className="text-xl font-bold text-white/30 uppercase tracking-[0.2em]">Your wishlist is empty</p>
              <button 
                onClick={() => navigate('/college-finder')}
                className="mt-8 text-blue-400 hover:text-blue-300 font-black uppercase text-sm tracking-widest underline decoration-2 underline-offset-8"
              >
                Explore Colleges
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlist.map(college => (
                <div key={college._id} className="relative group">
                  <CollegeCard 
                    college={college}
                    onWishlist={removeFromWishlist}
                    onCompare={handleCompare}
                    isWishlisted={true}
                    isComparing={compareList.some(c => c._id === college._id)}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Wishlist;
