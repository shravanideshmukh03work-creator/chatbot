import React from 'react';
import { MapPin, TrendingUp, Trophy, Star, Heart, GitCompare, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CollegeCard = ({ college, onWishlist, onCompare, isWishlisted, isComparing }) => {
  const navigate = useNavigate();

  return (
    <div className="group relative bg-white border border-gray-100 rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 overflow-hidden">
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-6">
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-gray-900 mb-2 leading-tight group-hover:text-blue-600 transition-colors duration-300 tracking-tight">
              {college.name}
            </h3>
            <div className="flex items-center gap-4 text-gray-500 font-medium text-xs uppercase tracking-widest">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-blue-500" />
                {college.location.city}, {college.location.state}
              </span>
              <span className="flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                {college.rating || '4.5'}
              </span>
            </div>
          </div>
          
          <div className="flex flex-col gap-2">
            <button 
              onClick={(e) => { e.stopPropagation(); onWishlist(college); }}
              className={`p-2.5 rounded-2xl transition-all duration-300 border ${isWishlisted ? 'bg-red-50 border-red-200 text-red-500' : 'bg-gray-50 border-gray-100 text-gray-400 hover:text-red-500 hover:bg-red-50'}`}
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-500' : ''}`} />
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); onCompare(college); }}
              className={`p-2.5 rounded-2xl transition-all duration-300 border ${isComparing ? 'bg-blue-50 border-blue-200 text-blue-500' : 'bg-gray-50 border-gray-100 text-gray-400 hover:text-blue-500 hover:bg-blue-50'}`}
            >
              <GitCompare className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 transition-all group-hover:border-blue-100 group-hover:bg-blue-50/30">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Placement</p>
            </div>
            <p className="text-xl font-bold text-gray-900 tracking-tight">₹{college.placement.averagePackage}L <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">LPA</span></p>
          </div>
          
          <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 transition-all group-hover:border-blue-100 group-hover:bg-blue-50/30">
            <div className="flex items-center gap-2 mb-2">
              <Trophy className="w-4 h-4 text-orange-500" />
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Ranking</p>
            </div>
            <p className="text-xl font-bold text-gray-900 tracking-tight">#{college.ranking}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate(`/college/${college._id}`)}
            className="flex-1 bg-blue-600 text-white py-4 rounded-2xl font-bold text-sm uppercase tracking-wider shadow-lg hover:bg-blue-700 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2"
          >
            <span>Explore Details</span>
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
          
          <div className={`px-4 py-4 rounded-2xl border text-center transition-all duration-300 ${college.admissionStatus === 'Open' ? 'bg-green-50 border-green-100 text-green-600' : 'bg-red-50 border-red-100 text-red-600'}`}>
            <p className="text-[8px] font-bold uppercase tracking-widest mb-0.5">Admissions</p>
            <p className="text-[10px] font-bold uppercase tracking-wider">{college.admissionStatus}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollegeCard;
