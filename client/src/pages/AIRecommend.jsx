import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { Sparkles, Send, BrainCircuit, GraduationCap, MapPin, Target } from 'lucide-react';
import api from '../services/api';

const AIRecommend = () => {
  const [formData, setFormData] = useState({
    budget: 25,
    marks: '',
    location: '',
    course: ''
  });
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const prompt = `Based on my budget of ₹${formData.budget}L, marks of ${formData.marks}%, preferred location ${formData.location}, and interest in ${formData.course}, suggest 3 best colleges from India. Format the response with clear headings for each college and include why they are a good fit.`;
      
      const res = await api.post('/chatbot', { message: prompt });
      setRecommendation(res.data.reply);
    } catch (err) {
      console.error('AI Recommendation Error:', err);
      alert('Failed to get recommendation. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex text-white">
      <Sidebar />
      
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12">
            <h1 className="text-5xl font-black tracking-tighter mb-4 flex items-center gap-4">
              AI <span className="text-blue-500">Recommendation</span>
              <BrainCircuit className="w-10 h-10 text-blue-500/50" />
            </h1>
            <p className="text-blue-100/40 font-semibold tracking-wide uppercase text-xs">
              Powered by Advanced AI to find your ideal match
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <div className="bg-white/10 backdrop-blur-2xl border border-white/15 rounded-[2rem] p-8 shadow-2xl sticky top-8">
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="group">
                    <label className="flex items-center gap-2 text-xs font-bold text-blue-300 uppercase tracking-widest mb-3 ml-1">
                      <GraduationCap className="w-4 h-4" /> Course Interest
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. B.Tech Computer Science"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-5 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                      value={formData.course}
                      onChange={e => setFormData({...formData, course: e.target.value})}
                      required
                    />
                  </div>

                  <div className="group">
                    <label className="flex items-center gap-2 text-xs font-bold text-blue-300 uppercase tracking-widest mb-3 ml-1">
                      <Target className="w-4 h-4" /> Academic Marks (%)
                    </label>
                    <input
                      type="number"
                      placeholder="e.g. 85"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-5 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                      value={formData.marks}
                      onChange={e => setFormData({...formData, marks: e.target.value})}
                      required
                    />
                  </div>

                  <div className="group">
                    <label className="flex items-center gap-2 text-xs font-bold text-blue-300 uppercase tracking-widest mb-3 ml-1">
                      <MapPin className="w-4 h-4" /> Preferred Location
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Bangalore or Mumbai"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-5 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                      value={formData.location}
                      onChange={e => setFormData({...formData, location: e.target.value})}
                      required
                    />
                  </div>

                  <div className="group">
                    <label className="block text-xs font-bold text-blue-300 uppercase tracking-widest mb-3 ml-1">
                      Max Budget: <span className="text-white ml-1 font-black">₹{formData.budget}L</span>
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="50"
                      className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-500"
                      value={formData.budget}
                      onChange={e => setFormData({...formData, budget: e.target.value})}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-xl hover:shadow-blue-500/25 transform active:scale-[0.98] transition-all flex items-center justify-center gap-3"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5" />
                        Get Recommendation
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            <div className="lg:col-span-2">
              {recommendation ? (
                <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] -mr-32 -mt-32 group-hover:bg-blue-500/20 transition-all duration-700" />
                  
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-8">
                      <div className="p-3 bg-blue-500/20 rounded-2xl">
                        <BrainCircuit className="w-6 h-6 text-blue-400" />
                      </div>
                      <h2 className="text-2xl font-black tracking-tight">AI Analysis Results</h2>
                    </div>
                    
                    <div className="prose prose-invert max-w-none prose-p:text-blue-100/70 prose-p:leading-relaxed prose-headings:text-white prose-headings:font-black prose-headings:tracking-tight prose-strong:text-blue-400 whitespace-pre-wrap font-medium leading-relaxed">
                      {recommendation}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center bg-white/[0.02] border border-dashed border-white/10 rounded-[2.5rem] p-20 text-center">
                  <Sparkles className="w-16 h-16 text-white/5 mb-6" />
                  <p className="text-xl font-bold text-white/20 uppercase tracking-[0.2em]">Enter your details to generate AI insights</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AIRecommend;
