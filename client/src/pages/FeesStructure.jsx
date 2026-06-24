import React from 'react';
import { Download, CreditCard, CheckCircle, Info } from 'lucide-react';
import collegeData from '../data/collegeData.json';

const FeesStructure = () => {
  const { btech: btechFees, mtech: mtechFees } = collegeData.fees;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/files/fees-structure.pdf';
    link.download = 'JNIE_Fees_Structure_2026.pdf';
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
            Fees <span className="text-blue-600">Structure</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto font-medium">
            Transparent and competitive fee structure for all our academic programs. 
            Invest in your future with JNIE.
          </p>
        </div>

        {/* Action Button */}
        <div className="flex justify-end mb-8">
          <button 
            onClick={handleDownload}
            className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 font-bold uppercase tracking-widest text-sm"
          >
            <Download size={18} />
            <span>Download Fee Structure</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-12">
          {/* B.Tech Section */}
          <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 overflow-hidden border border-gray-100">
            <div className="bg-blue-600 px-8 py-6 flex items-center space-x-3">
              <CreditCard className="text-white" size={24} />
              <h2 className="text-xl font-black text-white uppercase tracking-widest">B.Tech Programs</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="px-8 py-4 text-xs font-black text-gray-500 uppercase tracking-widest">Course Name</th>
                    <th className="px-8 py-4 text-xs font-black text-gray-500 uppercase tracking-widest">Department</th>
                    <th className="px-8 py-4 text-xs font-black text-gray-500 uppercase tracking-widest text-center">Intake</th>
                    <th className="px-8 py-4 text-xs font-black text-gray-500 uppercase tracking-widest text-right">Fee (Per Sem)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {btechFees.map((fee, idx) => (
                    <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-8 py-5 text-sm font-bold text-gray-800">{fee.branch}</td>
                      <td className="px-8 py-5 text-sm text-gray-600 font-medium">Engineering</td>
                      <td className="px-8 py-5 text-sm text-gray-600 font-medium text-center">{fee.intake}</td>
                      <td className="px-8 py-5 text-sm font-black text-blue-600 text-right">{fee.feePerSem}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* M.Tech Section */}
          <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 overflow-hidden border border-gray-100">
            <div className="bg-gray-800 px-8 py-6 flex items-center space-x-3">
              <CreditCard className="text-white" size={24} />
              <h2 className="text-xl font-black text-white uppercase tracking-widest">M.Tech Programs</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="px-8 py-4 text-xs font-black text-gray-500 uppercase tracking-widest">Course Name</th>
                    <th className="px-8 py-4 text-xs font-black text-gray-500 uppercase tracking-widest">Department</th>
                    <th className="px-8 py-4 text-xs font-black text-gray-500 uppercase tracking-widest text-center">Intake</th>
                    <th className="px-8 py-4 text-xs font-black text-gray-500 uppercase tracking-widest text-right">Fee (Per Sem)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {mtechFees.map((fee, idx) => (
                    <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-8 py-5 text-sm font-bold text-gray-800">{fee.branch}</td>
                      <td className="px-8 py-5 text-sm text-gray-600 font-medium">Post Graduate</td>
                      <td className="px-8 py-5 text-sm text-gray-600 font-medium text-center">{fee.intake}</td>
                      <td className="px-8 py-5 text-sm font-black text-blue-600 text-right">{fee.feePerSem}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Important Notes */}
        <div className="mt-12 bg-blue-50 rounded-3xl p-8 border border-blue-100">
          <div className="flex items-start space-x-4">
            <div className="bg-blue-600 p-2 rounded-xl text-white mt-1">
              <Info size={20} />
            </div>
            <div>
              <h3 className="text-lg font-black text-blue-900 uppercase tracking-widest mb-4">Important Notes</h3>
              <ul className="space-y-3">
                {[
                  'Fees are subject to change as per university regulations.',
                  'Hostel and transportation fees are not included in the above structure.',
                  'Scholarships are available for meritorious and needy students.',
                  'Examination fees will be charged separately as per university norms.'
                ].map((note, idx) => (
                  <li key={idx} className="flex items-center space-x-3 text-blue-800 font-medium">
                    <CheckCircle size={16} className="text-blue-600 flex-shrink-0" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeesStructure;
