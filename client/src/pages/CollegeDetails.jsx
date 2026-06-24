import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import api from '../services/api';
import { 
  MapPin, 
  BookOpen, 
  DollarSign, 
  TrendingUp, 
  Trophy, 
  CheckCircle2, 
  Heart, 
  GitCompare,
  ArrowLeft,
  Building2,
  Users
} from 'lucide-react';

const CollegeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [college, setCollege] = useState(null);
  const [loading, setLoading] = useState(true);
  const [wishlist, setWishlist] = useState([]);
  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    const fetchCollegeAndWishlist = async () => {
      try {
        const [collegeRes, wishlistRes] = await Promise.all([
          api.get(`/colleges/${id}`),
          api.get('/colleges/wishlist')
        ]);
        setCollege(collegeRes.data);
        setWishlist(wishlistRes.data);
        setIsWishlisted(wishlistRes.data.some(item => item.collegeId === id));
      } catch (err) {
        console.error('Error fetching details:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCollegeAndWishlist();
  }, [id]);

  const toggleWishlist = async () => {
    try {
      const res = await api.post(`/colleges/wishlist/${id}`);
      setIsWishlisted(res.data.action === 'added');
      // Refresh wishlist data
      const wishlistRes = await api.get('/colleges/wishlist');
      setWishlist(wishlistRes.data);
    } catch (err) {
      console.error('Wishlist toggle error:', err);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-[#050505] flex">
      <Sidebar />
      <div className="flex-1 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    </div>
  );

  if (!college) return <div>College not found</div>;

  return (
    <div className="min-h-screen bg-[#050505] flex">
      <Sidebar />
      
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-5xl mx-auto">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors mb-8 font-bold text-sm uppercase tracking-widest"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Finder
          </button>

          <div className="relative group mb-12">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 rounded-[2rem] blur-3xl -z-10 group-hover:from-blue-600/30 transition-all duration-500" />
            
            <div className="bg-white/10 backdrop-blur-2xl border border-white/15 rounded-[2.5rem] p-10 shadow-2xl">
              <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-12">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] ${college.admissionStatus === 'Open' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
                      Admissions {college.admissionStatus}
                    </span>
                    <span className="px-4 py-1.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 text-[10px] font-black uppercase tracking-[0.2em]">
                      Rank #{college.ranking}
                    </span>
                  </div>
                  <h1 className="text-6xl font-black text-white tracking-tighter mb-4 leading-none">
                    {college.name}
                  </h1>
                  <p className="flex items-center gap-2 text-blue-200/60 font-bold text-sm uppercase tracking-widest">
                    <MapPin className="w-4 h-4 text-blue-500" />
                    {college.location.address}, {college.location.city}, {college.location.state}
                  </p>
                </div>

                <div className="flex gap-3">
                  <button 
                    onClick={toggleWishlist}
                    className={`p-4 rounded-2xl transition-all duration-300 border ${isWishlisted ? 'bg-red-500/20 border-red-500/50 text-red-400' : 'bg-white/5 border-white/10 text-white hover:bg-white/10'}`}
                  >
                    <Heart className={`w-6 h-6 ${isWishlisted ? 'fill-red-400' : ''}`} />
                  </button>
                  <button className="bg-white/5 border border-white/10 p-4 rounded-2xl text-white hover:bg-white/10 transition-all duration-300">
                    <GitCompare className="w-6 h-6" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white/5 border border-white/10 rounded-3xl p-6 transition-all hover:bg-white/10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-blue-500/20 rounded-xl">
                      <TrendingUp className="w-5 h-5 text-blue-400" />
                    </div>
                    <p className="text-xs font-black text-blue-200/40 uppercase tracking-widest">Placements</p>
                  </div>
                  <p className="text-3xl font-black text-white mb-1">₹{college.placement.averagePackage}L</p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Average Annual Package</p>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-3xl p-6 transition-all hover:bg-white/10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-emerald-500/20 rounded-xl">
                      <DollarSign className="w-5 h-5 text-emerald-400" />
                    </div>
                    <p className="text-xs font-black text-blue-200/40 uppercase tracking-widest">Fee Structure</p>
                  </div>
                  <p className="text-3xl font-black text-white mb-1">₹{college.fees.tuitionFee / 100000}L</p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Per Year (Approx)</p>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-3xl p-6 transition-all hover:bg-white/10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-amber-500/20 rounded-xl">
                      <BookOpen className="w-5 h-5 text-amber-400" />
                    </div>
                    <p className="text-xs font-black text-blue-200/40 uppercase tracking-widest">Courses</p>
                  </div>
                  <p className="text-3xl font-black text-white mb-1">{college.coursesOffered.length}</p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Specializations Available</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <section className="bg-white/5 border border-white/10 rounded-[2.5rem] p-10">
              <h2 className="text-2xl font-black text-white mb-8 flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-blue-500" />
                Offered Programs
              </h2>
              <div className="space-y-4">
                {college.coursesOffered.map((course, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-white/[0.02] border border-white/5 rounded-2xl group hover:bg-white/5 transition-all">
                    <span className="text-lg font-bold text-blue-100">{course}</span>
                    <ChevronRight className="w-4 h-4 text-white/20 group-hover:text-blue-400 transition-all" />
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-white/5 border border-white/10 rounded-[2.5rem] p-10">
              <h2 className="text-2xl font-black text-white mb-8 flex items-center gap-3">
                <Building2 className="w-6 h-6 text-blue-500" />
                Infrastructure & Stats
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 bg-white/[0.02] border border-white/5 rounded-3xl text-center">
                  <Users className="w-6 h-6 text-blue-400 mx-auto mb-3" />
                  <p className="text-2xl font-black text-white mb-1">95%</p>
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Placement Rate</p>
                </div>
                <div className="p-6 bg-white/[0.02] border border-white/5 rounded-3xl text-center">
                  <Trophy className="w-6 h-6 text-amber-400 mx-auto mb-3" />
                  <p className="text-2xl font-black text-white mb-1">A+</p>
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">NAAC Rating</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CollegeDetails;
