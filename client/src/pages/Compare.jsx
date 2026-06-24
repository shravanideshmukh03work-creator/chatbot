import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { GitCompare, X, DollarSign, TrendingUp, Trophy, MapPin, Building2 } from 'lucide-react';

const Compare = () => {
  const [compareList, setCompareList] = useState(JSON.parse(localStorage.getItem('compareList') || '[]'));

  const removeFromCompare = (id) => {
    const newList = compareList.filter(c => c._id !== id);
    setCompareList(newList);
    localStorage.setItem('compareList', JSON.stringify(newList));
  };

  const comparisonRows = [
    { label: 'Location', key: 'location', icon: MapPin, render: (c) => `${c.location.city}, ${c.location.state}` },
    { label: 'Tuition Fee (L/yr)', key: 'fees', icon: DollarSign, render: (c) => `₹${c.fees.tuitionFee / 100000}L` },
    { label: 'Avg Package', key: 'placement', icon: TrendingUp, render: (c) => `₹${c.placement.averagePackage} LPA` },
    { label: 'NIRF Ranking', key: 'ranking', icon: Trophy, render: (c) => `#${c.ranking}` },
    { label: 'Total Courses', key: 'courses', icon: Building2, render: (c) => c.coursesOffered.length },
  ];

  return (
    <div className="min-h-screen bg-[#050505] flex text-white">
      <Sidebar />
      
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h1 className="text-5xl font-black tracking-tighter mb-4 flex items-center gap-4">
              Compare <span className="text-blue-500">Colleges</span>
              <GitCompare className="w-10 h-10 text-blue-500/50" />
            </h1>
            <p className="text-blue-100/40 font-semibold tracking-wide uppercase text-xs">
              Make an informed decision by comparing side-by-side
            </p>
          </div>

          {compareList.length === 0 ? (
            <div className="bg-white/5 border border-white/10 rounded-[2.5rem] py-32 text-center">
              <GitCompare className="w-16 h-16 text-white/10 mx-auto mb-6" />
              <p className="text-xl font-bold text-white/30 uppercase tracking-[0.2em]">Add colleges to start comparison</p>
            </div>
          ) : (
            <div className="bg-white/10 backdrop-blur-2xl border border-white/15 rounded-[2.5rem] overflow-hidden shadow-2xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr>
                      <th className="p-8 border-b border-white/10 w-1/4">
                        <p className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em]">Comparison Matrix</p>
                      </th>
                      {compareList.map(college => (
                        <th key={college._id} className="p-8 border-b border-white/10 border-l border-white/5 min-w-[250px] relative group">
                          <button 
                            onClick={() => removeFromCompare(college._id)}
                            className="absolute top-4 right-4 p-2 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-xl transition-all duration-300 opacity-0 group-hover:opacity-100"
                          >
                            <X className="w-4 h-4" />
                          </button>
                          <h3 className="text-2xl font-black tracking-tighter leading-tight mb-2">{college.name}</h3>
                          <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-[8px] font-black uppercase tracking-widest border border-blue-500/30">
                            ID: {college._id.slice(-6)}
                          </span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonRows.map((row, idx) => (
                      <tr key={idx} className="group">
                        <td className="p-8 border-b border-white/5 font-bold text-blue-100/60 bg-white/[0.02]">
                          <div className="flex items-center gap-3">
                            <row.icon className="w-5 h-5 text-blue-500" />
                            <span className="text-sm uppercase tracking-widest">{row.label}</span>
                          </div>
                        </td>
                        {compareList.map(college => (
                          <td key={college._id} className="p-8 border-b border-white/5 border-l border-white/5 text-xl font-black">
                            {row.render(college)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Compare;
