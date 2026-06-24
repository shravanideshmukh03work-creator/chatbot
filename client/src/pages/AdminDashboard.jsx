import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { LayoutDashboard, BookOpen, Users, DollarSign, GraduationCap, Building } from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('admission');
  const [modules, setModules] = useState([]);
  const [formData, setFormData] = useState({ title: '', description: '', type: 'admission' });

  const fetchModules = async () => {
    try {
      const res = await api.get(`/admin?type=${activeTab}`);
      setModules(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchModules();
    setFormData(prev => ({ ...prev, type: activeTab }));
  }, [activeTab]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin', formData);
      setFormData({ title: '', description: '', type: activeTab });
      fetchModules();
    } catch (err) {
      alert('Error creating module');
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure?')) {
      await api.delete(`/admin/${id}`);
      fetchModules();
    }
  };

  const tabs = [
    { id: 'admission', label: 'Admission', icon: Users },
    { id: 'syllabus', label: 'Syllabus', icon: BookOpen },
    { id: 'fees', label: 'Fees', icon: DollarSign },
    { id: 'scholarship', label: 'Scholarship', icon: GraduationCap },
    { id: 'infrastructure', label: 'Infrastructure', icon: Building },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      <div className="w-64 bg-blue-900 text-white p-6">
        <h2 className="text-2xl font-bold mb-8">Admin Portal</h2>
        <nav className="space-y-4">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-3 w-full p-3 rounded ${activeTab === tab.id ? 'bg-blue-700' : 'hover:bg-blue-800'}`}
            >
              <tab.icon size={20} />
              <span>{tab.label}</span>
            </button>
          ))}
          <button onClick={() => { localStorage.clear(); window.location.href = '/login'; }} className="w-full text-left p-3 hover:bg-red-600 rounded mt-8">
            Logout
          </button>
        </nav>
      </div>

      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-6 text-gray-800 capitalize">{activeTab} Management</h1>
        
        <div className="bg-white p-6 rounded shadow mb-8">
          <h3 className="text-xl font-semibold mb-4">Add New Entry</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input 
              type="text" 
              placeholder="Title" 
              className="w-full p-2 border rounded"
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
              required
            />
            <textarea 
              placeholder="Description / Details" 
              className="w-full p-2 border rounded h-32"
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
              required
            ></textarea>
            <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">Add Entry</button>
          </form>
        </div>

        <div className="grid gap-4">
          {modules.map(mod => (
            <div key={mod._id} className="bg-white p-4 rounded shadow flex justify-between items-start">
              <div>
                <h4 className="font-bold text-lg">{mod.title}</h4>
                <p className="text-gray-600">{mod.description}</p>
                <span className="text-sm text-gray-400 mt-2 block">ID: {mod._id}</span>
              </div>
              <button onClick={() => handleDelete(mod._id)} className="text-red-500 hover:text-red-700">Delete</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;