import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, CheckCircle2, FlaskConical, Users, BookOpen } from 'lucide-react';

const departmentData = {
  cse: {
    title: 'Computer Science & Engineering',
    overview: 'The Department of Computer Science & Engineering (CSE) is committed to providing students with a strong foundation in both theoretical and practical aspects of computing. Our curriculum is designed to keep pace with the rapidly evolving tech landscape, covering areas like Artificial Intelligence, Machine Learning, Data Science, and Software Engineering.',
    labs: ['AI & Robotics Lab', 'Cloud Computing Lab', 'Network Security Lab', 'Mobile App Development Lab'],
    faculty: [
      { name: 'Dr. Amitabh Sharma', role: 'Head of Department', expertise: 'Artificial Intelligence' },
      { name: 'Prof. Sneha Gupta', role: 'Associate Professor', expertise: 'Cloud Computing' },
    ],
    highlights: ['100% Placement Record', 'Industry Partnerships with Google & AWS', 'State-of-the-art Infrastructure']
  },
  it: {
    title: 'Information Technology',
    overview: 'The Department of Information Technology (IT) focuses on the application of computing technology to meet the needs of businesses and organizations. Our students learn about database management, network administration, web development, and cybersecurity, preparing them for diverse roles in the IT industry.',
    labs: ['Database Systems Lab', 'Web Technologies Lab', 'Cybersecurity Lab', 'Operating Systems Lab'],
    faculty: [
      { name: 'Dr. Rajesh Khanna', role: 'Head of Department', expertise: 'Cybersecurity' },
      { name: 'Prof. Meera Nair', role: 'Assistant Professor', expertise: 'Database Management' },
    ],
    highlights: ['Focus on Practical Skills', 'Strong Alumni Network', 'Annual Tech Symposium']
  },
  mechanical: {
    title: 'Mechanical Engineering',
    overview: 'The Department of Mechanical Engineering is one of the oldest and most versatile branches of engineering. Our program provides a comprehensive understanding of mechanics, thermodynamics, robotics, and manufacturing, with a focus on sustainable and innovative engineering solutions.',
    labs: ['Thermodynamics Lab', 'Fluid Mechanics Lab', 'Robotics & Automation Lab', 'CAD/CAM Lab'],
    faculty: [
      { name: 'Dr. Vikram Rathore', role: 'Head of Department', expertise: 'Robotics' },
      { name: 'Prof. Arjun Singh', role: 'Associate Professor', expertise: 'Manufacturing Processes' },
    ],
    highlights: ['Hands-on Lab Experience', 'Innovative Design Projects', 'Excellent Placement in Core Companies']
  },
  electrical: {
    title: 'Electrical Engineering',
    overview: 'The Department of Electrical Engineering prepares students for careers in power systems, control engineering, and electronics. Our curriculum covers everything from traditional power generation to modern renewable energy systems and smart grids.',
    labs: ['Power Systems Lab', 'Control Systems Lab', 'Renewable Energy Lab', 'Electrical Machines Lab'],
    faculty: [
      { name: 'Dr. Suresh Babu', role: 'Head of Department', expertise: 'Power Systems' },
      { name: 'Prof. Kavita Reddy', role: 'Associate Professor', expertise: 'Control Engineering' },
    ],
    highlights: ['Expertise in Power Systems', 'Focus on Renewable Energy', 'Research Opportunities']
  }
};

const DepartmentDetail = () => {
  const { slug } = useParams();
  const dept = departmentData[slug] || departmentData['cse'];

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="bg-blue-900 py-24 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <Link to="/departments" className="inline-flex items-center text-blue-300 hover:text-white transition-colors mb-6">
            <ChevronLeft size={20} className="mr-2" /> Back to Departments
          </Link>
          <h1 className="text-5xl font-extrabold mb-4">{dept.title}</h1>
          <p className="text-blue-200 text-lg max-w-2xl">Excellence in Engineering through Innovation and Research.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Overview & Highlights */}
            <div className="lg:col-span-2 space-y-12">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-gray-900 flex items-center">
                  <BookOpen size={28} className="text-blue-600 mr-3" /> Overview
                </h2>
                <p className="text-gray-600 leading-relaxed text-lg">{dept.overview}</p>
              </div>

              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-gray-900 flex items-center">
                  <CheckCircle2 size={28} className="text-blue-600 mr-3" /> Key Highlights
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {dept.highlights.map((highlight, idx) => (
                    <div key={idx} className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-blue-800 font-medium flex items-center">
                      <CheckCircle2 size={18} className="text-blue-600 mr-3 flex-shrink-0" /> {highlight}
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-gray-900 flex items-center">
                  <FlaskConical size={28} className="text-blue-600 mr-3" /> Laboratories
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {dept.labs.map((lab, idx) => (
                    <div key={idx} className="bg-gray-50 p-6 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
                      <h4 className="font-bold text-gray-800 mb-2">{lab}</h4>
                      <p className="text-sm text-gray-500">Equipped with the latest industry-standard tools and technologies.</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Faculty Section */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 sticky top-28">
                <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
                  <Users size={24} className="text-blue-600 mr-3" /> Key Faculty
                </h3>
                <div className="space-y-8">
                  {dept.faculty.map((f, idx) => (
                    <div key={idx} className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                        {f.name[0]}
                      </div>
                      <div>
                        <div className="font-bold text-gray-800">{f.name}</div>
                        <div className="text-blue-600 text-sm font-medium">{f.role}</div>
                        <div className="text-gray-500 text-sm mt-1">Expertise: {f.expertise}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-10 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-lg">
                  View All Faculty
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DepartmentDetail;
