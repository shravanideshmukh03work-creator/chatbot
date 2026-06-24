import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FileText, 
  ClipboardCheck, 
  Download, 
  HelpCircle, 
  CheckCircle, 
  ArrowRight,
  ShieldCheck,
  UserPlus
} from 'lucide-react';
import collegeData from '../data/collegeData.json';

const Admission = () => {
  const navigate = useNavigate();
  const { steps, eligibility } = collegeData.admission;
  const { list: documents } = collegeData.documents;

  const handleDownloadForm = () => {
    const link = document.createElement('a');
    link.href = '/files/admission-form.pdf';
    link.download = 'JNIE_Admission_Form_2026.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="pt-32 pb-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 uppercase tracking-tight">
            Admission <span className="text-blue-600">Process</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto font-medium">
            Your journey to excellence starts here. Follow our streamlined admission process 
            to join JNIE's vibrant academic community.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
          <button 
            onClick={() => navigate('/register-now')}
            className="flex items-center justify-center space-x-2 bg-blue-600 text-white px-10 py-4 rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20 font-black uppercase tracking-widest text-sm"
          >
            <UserPlus size={20} />
            <span>Register Now</span>
          </button>
          <button 
            onClick={handleDownloadForm}
            className="flex items-center justify-center space-x-2 bg-white text-gray-900 border-2 border-gray-200 px-10 py-4 rounded-2xl hover:bg-gray-50 transition-all font-black uppercase tracking-widest text-sm"
          >
            <Download size={20} />
            <span>Download Admission Form</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Eligibility Card */}
          <div className="lg:col-span-2 bg-white rounded-[2.5rem] shadow-xl shadow-gray-200/50 p-10 border border-gray-100">
            <div className="flex items-center space-x-4 mb-8">
              <div className="bg-blue-600 p-3 rounded-2xl text-white">
                <ShieldCheck size={24} />
              </div>
              <h2 className="text-2xl font-black text-gray-900 uppercase tracking-widest">Eligibility Criteria</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-lg font-black text-blue-600 uppercase tracking-widest">B.Tech Programs</h3>
                <ul className="space-y-3">
                  {eligibility.btech.map((item, i) => (
                    <li key={i} className="flex items-start space-x-3 text-gray-600 font-bold">
                      <CheckCircle size={18} className="text-blue-600 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-black text-gray-800 uppercase tracking-widest">M.Tech Programs</h3>
                <ul className="space-y-3">
                  {eligibility.mtech.map((item, i) => (
                    <li key={i} className="flex items-start space-x-3 text-gray-600 font-bold">
                      <CheckCircle size={18} className="text-gray-400 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Documents Card */}
          <div className="bg-gray-900 rounded-[2.5rem] shadow-2xl p-10 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/20 rounded-full blur-3xl"></div>
            <div className="flex items-center space-x-4 mb-8">
              <div className="bg-white/10 p-3 rounded-2xl text-white">
                <FileText size={24} />
              </div>
              <h2 className="text-2xl font-black uppercase tracking-widest">Required Documents</h2>
            </div>
            <ul className="space-y-4">
              {documents.map((doc, i) => (
                <li key={i} className="flex items-center space-x-3 text-gray-300 font-bold text-sm">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Process Steps */}
        <div className="bg-white rounded-[2.5rem] shadow-xl shadow-gray-200/50 p-10 border border-gray-100">
          <div className="flex items-center space-x-4 mb-12">
            <div className="bg-blue-600 p-3 rounded-2xl text-white">
              <ClipboardCheck size={24} />
            </div>
            <h2 className="text-2xl font-black text-gray-900 uppercase tracking-widest">Admission Steps</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="relative group">
                <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-xl font-black text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 border border-gray-100 group-hover:shadow-lg group-hover:shadow-blue-500/20">
                  {idx + 1}
                </div>
                <h4 className="font-black text-gray-900 uppercase tracking-widest text-sm mb-3">{step.title}</h4>
                <p className="text-gray-500 text-xs font-bold leading-relaxed">{step.description}</p>
                {idx < steps.length - 1 && (
                  <div className="hidden md:block absolute top-7 left-14 w-full border-t-2 border-dashed border-gray-100 -z-0"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Help CTA */}
        <div className="mt-16 bg-blue-600 rounded-[3rem] p-12 text-center text-white shadow-2xl shadow-blue-500/30">
          <HelpCircle size={48} className="mx-auto mb-6 text-blue-200 opacity-50" />
          <h2 className="text-3xl font-black uppercase tracking-widest mb-4">Still have questions?</h2>
          <p className="text-blue-100 font-bold mb-8 max-w-xl mx-auto">Our dedicated admission counselors are here to help you through the entire process. Reach out to us today!</p>
          <button className="bg-white text-blue-600 px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-blue-50 transition-all flex items-center mx-auto space-x-3">
            <span>Contact Support</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Admission;
