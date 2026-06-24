import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Brain, 
  Target, 
  Building2, 
  ArrowRight, 
  Sparkles, 
  GraduationCap, 
  Briefcase, 
  LineChart,
  Loader2,
  Lock,
  UserPlus,
  Info,
  CheckCircle2
} from 'lucide-react';
import api from '../services/api';

import companyData from '../data/companyData.json';
import { cleanResponse } from '../utils/formatUtils';

const CareerAdvisor = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  // Predictor State
  const [marks, setMarks] = useState('');
  const [interest, setInterest] = useState('');
  const [predictorResult, setPredictorResult] = useState(null);
  const [predictorLoading, setPredictorLoading] = useState(false);
  const [isAiFallbackPredictor, setIsAiFallbackPredictor] = useState(false);

  // Recommendation State
  const [skills, setSkills] = useState('');
  const [branch, setBranch] = useState('');
  const [experience, setExperience] = useState('Entry Level');
  const [recommendationResult, setRecommendationResult] = useState(null);
  const [recommendationLoading, setRecommendationLoading] = useState(false);
  const [isAiFallbackRecommendation, setIsAiFallbackRecommendation] = useState(false);

  const handlePredictBranches = async (e) => {
    e.preventDefault();
    if (!user) return;
    setPredictorLoading(true);
    setIsAiFallbackPredictor(false);
    
    // 1. Check Predefined Mapping (Smart)
    const marksInt = parseInt(marks);
    const interestKey = interest.toUpperCase();
    let mapping = null;

    if (interestKey.includes('CODING') || interestKey.includes('SOFTWARE')) {
      mapping = companyData.branchMapping["CODING / SOFTWARE"];
    } else if (interestKey.includes('ROBOTICS') || interestKey.includes('HARDWARE')) {
      mapping = companyData.branchMapping["ROBOTICS / HARDWARE"];
    } else if (interestKey.includes('AI') || interestKey.includes('DATA')) {
      mapping = companyData.branchMapping["AI / DATA"];
    } else if (interestKey.includes('MANAGEMENT') || interestKey.includes('OPERATIONS')) {
      mapping = companyData.branchMapping["MANAGEMENT / OPERATIONS"];
    } else if (interestKey.includes('DESIGN') || interestKey.includes('UX')) {
      mapping = companyData.branchMapping["UI/UX DESIGN"];
    } else {
      // Fallback to marks mapping if interest not matched
      const marksMatch = companyData.marksMapping.find(m => marksInt >= m.minMarks);
      if (marksMatch) {
        mapping = { branches: marksMatch.branches, focus: ["Based on academic performance"] };
      }
    }
    
    if (mapping) {
      setTimeout(() => {
        const branchesStr = mapping.branches.join(', ');
        const focusStr = mapping.focus.join(', ');
        setPredictorResult(cleanResponse(`Suggested Branches:\n${branchesStr}\n\nFocus Areas:\n${focusStr}`));
        setPredictorLoading(false);
      }, 600);
      return;
    }

    // 2. AI Fallback
    try {
      const res = await api.post('/chatbot', { 
        message: `Predict 2-4 engineering branches for a student with ${marks}% marks and interest in ${interest}. Provide suggested branches and short focus areas. Keep it very short. No markdown.` 
      });
      setIsAiFallbackPredictor(true);
      // Backend already adds the 🤖 prefix
      setPredictorResult(cleanResponse(res.data.reply));
    } catch (err) {
      setPredictorResult("Information not available. Please check official website.");
    } finally {
      setPredictorLoading(false);
    }
  };

  const handleRecommendCompanies = async (e) => {
    e.preventDefault();
    if (!user) return;
    setRecommendationLoading(true);
    setIsAiFallbackRecommendation(false);
    
    const skillInput = skills.toLowerCase();
    const branchInput = branch.toLowerCase();
    
    // 1. Check Predefined Data (Domain Based)
    let matchedData = null;
    let matchedSkill = "";

    // Find first skill that matches our knowledge base
    for (const skill in companyData.skillsToCompanies) {
      if (skillInput.includes(skill)) {
        matchedData = companyData.skillsToCompanies[skill];
        matchedSkill = skill;
        break;
      }
    }

    if (matchedData) {
      setTimeout(() => {
        const companyList = matchedData.companies.map(c => `• ${c.name} → ${c.role}`).join('\n');
        setRecommendationResult(cleanResponse(`Companies:\n${companyList}`));
        setRecommendationLoading(false);
      }, 600);
      return;
    }

    // 2. AI Fallback
    try {
      const res = await api.post('/chatbot', { 
        message: `Recommend 3 companies and short job roles for a ${branch} student with skills: ${skills}. Format: Company -> Role. Keep it very short. No markdown.` 
      });
      setIsAiFallbackRecommendation(true);
      setRecommendationResult(cleanResponse(res.data.reply));
    } catch (err) {
      setRecommendationResult("Information not available. Please check official website.");
    } finally {
      setRecommendationLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-20 min-h-screen bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 space-y-4 animate-fade-in-up">
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 px-4 py-2 rounded-full shadow-sm">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600">AI Advisor with Fallback</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-gray-900 tracking-tight leading-none">
            AI Career <span className="text-blue-600">Advisor</span>
          </h1>
          <p className="text-gray-500 font-medium text-lg max-w-2xl mx-auto">
            Get personalized career guidance and course predictions powered by AI, with a robust fallback system for guaranteed results.
          </p>
        </div>

        {/* Feature Gating Notice */}
        {!user && (
          <div className="mb-12 bg-blue-600 rounded-[2.5rem] p-10 text-white flex flex-col md:flex-row items-center justify-between shadow-2xl shadow-blue-500/20 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:scale-110 transition-transform duration-700"></div>
            <div className="flex items-center space-x-6 relative z-10">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/30">
                <Lock className="w-8 h-8" />
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-black uppercase tracking-widest">Login first to use Career Advisor</h3>
                <p className="text-blue-100 font-bold opacity-90">🔒 Login to use this feature</p>
              </div>
            </div>
            <button 
              onClick={() => navigate('/register')}
              className="mt-6 md:mt-0 flex items-center space-x-3 px-10 py-5 bg-white text-blue-600 font-black rounded-2xl hover:shadow-xl hover:scale-105 active:scale-95 transition-all relative z-10 uppercase tracking-widest text-sm shadow-lg"
            >
              <UserPlus size={20} />
              <span>Register Now</span>
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* 1. Branch Predictor */}
          <div className={`bg-white rounded-[2.5rem] border border-gray-100 shadow-xl overflow-hidden flex flex-col ${!user ? 'opacity-50 grayscale pointer-events-none' : ''}`}>
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 text-white relative">
              <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest border border-white/20">Course Logic</div>
              <h2 className="text-2xl font-black flex items-center uppercase tracking-widest">
                <GraduationCap className="mr-3" /> Branch Predictor
              </h2>
            </div>
            
            <div className="p-10 flex-1 flex flex-col">
              <form onSubmit={handlePredictBranches} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Academic Marks (%)</label>
                  <input
                    type="number"
                    value={marks}
                    onChange={(e) => setMarks(e.target.value)}
                    placeholder="e.g. 85"
                    disabled={!user}
                    className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold text-gray-900 disabled:bg-gray-200"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Field of Interest</label>
                  <select
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    disabled={!user}
                    className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold text-gray-900 disabled:bg-gray-200 appearance-none"
                    required
                  >
                    <option value="">Select Interest</option>
                    <option value="Coding & Software">Coding & Software</option>
                    <option value="Robotics & Hardware">Robotics & Hardware</option>
                    <option value="Data & AI">Data & AI</option>
                    <option value="Management & Operations">Management & Operations</option>
                    <option value="Design & UI/UX">Design & UI/UX</option>
                  </select>
                </div>
                
                <button
                  type="submit"
                  disabled={!user || predictorLoading}
                  className="w-full py-5 bg-blue-600 text-white font-black rounded-2xl hover:bg-blue-700 shadow-xl shadow-blue-500/20 active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center space-x-2 uppercase tracking-widest text-sm"
                >
                  {predictorLoading ? <Loader2 className="animate-spin" /> : <><span>Predict Branches</span> <ArrowRight size={18} /></>}
                </button>
              </form>

              {predictorResult && (
                <div className="mt-8 p-8 bg-blue-50 border border-blue-100 rounded-3xl animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <Brain className="w-5 h-5 text-blue-600" />
                      <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Analysis Result</span>
                    </div>
                  </div>
                  <div className="prose prose-sm max-w-none text-gray-700 font-bold leading-relaxed whitespace-pre-line">
                    {predictorResult}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 2. Company Recommender */}
          <div className={`bg-white rounded-[2.5rem] border border-gray-100 shadow-xl overflow-hidden flex flex-col ${!user ? 'opacity-50 grayscale pointer-events-none' : ''}`}>
            <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-8 text-white relative">
              <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest border border-white/20">Career Logic</div>
              <h2 className="text-2xl font-black flex items-center uppercase tracking-widest">
                <Building2 className="mr-3" /> Job Recommender
              </h2>
            </div>
            
            <div className="p-10 flex-1 flex flex-col">
              <form onSubmit={handleRecommendCompanies} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Core Skills</label>
                  <input
                    type="text"
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                    placeholder="e.g. React, Python, AWS"
                    disabled={!user}
                    className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold text-gray-900 disabled:bg-gray-200"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Branch</label>
                    <input
                      type="text"
                      value={branch}
                      onChange={(e) => setBranch(e.target.value)}
                      placeholder="e.g. CSE"
                      disabled={!user}
                      className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold text-gray-900 disabled:bg-gray-200"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Experience</label>
                    <select
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      disabled={!user}
                      className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold text-gray-900 disabled:bg-gray-200 appearance-none"
                    >
                      <option value="Entry Level">Entry Level</option>
                      <option value="1-2 Years">1-2 Years</option>
                      <option value="3+ Years">3+ Years</option>
                    </select>
                  </div>
                </div>
                
                <button
                  type="submit"
                  disabled={!user || recommendationLoading}
                  className="w-full py-5 bg-indigo-600 text-white font-black rounded-2xl hover:bg-indigo-700 shadow-xl shadow-indigo-500/20 active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center space-x-2 uppercase tracking-widest text-sm"
                >
                  {recommendationLoading ? <Loader2 className="animate-spin" /> : <><span>Get Recommendations</span> <ArrowRight size={18} /></>}
                </button>
              </form>

              {recommendationResult && (
                <div className="mt-8 p-8 bg-indigo-50 border border-indigo-100 rounded-3xl animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <Sparkles className="w-5 h-5 text-indigo-600" />
                      <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Recommendations</span>
                    </div>
                  </div>
                  <div className="prose prose-sm max-w-none text-gray-700 font-bold leading-relaxed whitespace-pre-line">
                    {recommendationResult}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Target, title: "Precision Guidance", desc: "Data-driven career path prediction tailored to your unique profile." },
            { icon: Briefcase, title: "Industry Alignment", desc: "Stay ahead with recommendations that match current market trends." },
            { icon: LineChart, title: "Career Tracking", desc: "Monitor your progress and refine your skills with AI-powered tips." }
          ].map((item, i) => (
            <div key={i} className="p-10 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm group hover:shadow-xl transition-all duration-500">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-8 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                <item.icon size={28} />
              </div>
              <h3 className="text-xl font-black text-gray-900 mb-4 uppercase tracking-widest">{item.title}</h3>
              <p className="text-gray-500 text-sm font-bold leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CareerAdvisor;
