import React from 'react';
import { Cpu, Globe, Settings, Zap } from 'lucide-react';
import DepartmentCard from '../components/DepartmentCard';
import collegeData from '../data/collegeData.json';

const Departments = () => {
  const { departments: deptData } = collegeData;

  const departments = deptData.map(dept => ({
    ...dept,
    icon: dept.slug === 'cse' ? Cpu :
          dept.slug === 'it' ? Globe :
          dept.slug === 'mechanical' ? Settings : Zap
  }));

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="bg-blue-900 py-24 text-white text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-5xl font-extrabold mb-4">Our Departments</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">Explore our world-class departments and find your path to a successful engineering career.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12">
            {departments.map((dept) => (
              <DepartmentCard key={dept.slug} {...dept} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Departments;
