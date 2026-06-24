import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Departments from './pages/Departments';
import DepartmentDetail from './pages/DepartmentDetail';
import Admission from './pages/Admission';
import FeesStructure from './pages/FeesStructure';
import RegisterNow from './pages/RegisterNow';
import Courses from './pages/Courses';
import Placement from './pages/Placement';
import Contact from './pages/Contact';

// Original pages (keeping for backward compatibility or internal features)
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import StudentDashboard from './pages/StudentDashboard';
import CollegeDiscovery from './pages/CollegeDiscovery';
import CollegeFinder from './pages/CollegeFinder';
import CollegeDetails from './pages/CollegeDetails';
import Compare from './pages/Compare';
import Wishlist from './pages/Wishlist';
import AIRecommend from './pages/AIRecommend';
import Profile from './pages/Profile';

import CareerAdvisor from './pages/CareerAdvisor';

const PrivateRoute = ({ children, role }) => {
  const token = localStorage.getItem('token');
  const userRole = localStorage.getItem('role');
  
  if (!token) return <Navigate to="/login" />;
  if (role && userRole !== role) return <Navigate to="/" />;
  
  return children;
};

const DashboardRedirect = () => {
  const role = localStorage.getItem('role');
  return <Navigate to={role === 'admin' ? '/admin' : '/student'} />;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Main Website Layout */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="departments" element={<Departments />} />
          <Route path="departments/:slug" element={<DepartmentDetail />} />
          <Route path="admission" element={<Admission />} />
          <Route path="fees-structure" element={<FeesStructure />} />
          <Route path="register-now" element={<RegisterNow />} />
          <Route path="courses" element={<Courses />} />
          <Route path="placement" element={<Placement />} />
          <Route path="contact" element={<Contact />} />
          <Route path="career-advisor" element={<CareerAdvisor />} />
          <Route 
            path="dashboard" 
            element={
              <PrivateRoute>
                <DashboardRedirect />
              </PrivateRoute>
            } 
          />
          <Route 
            path="analytics" 
            element={
              <PrivateRoute>
                <StudentDashboard />
              </PrivateRoute>
            } 
          />
          <Route 
            path="history" 
            element={
              <PrivateRoute>
                <StudentDashboard />
              </PrivateRoute>
            } 
          />
          <Route 
            path="reports" 
            element={
              <PrivateRoute>
                <StudentDashboard />
              </PrivateRoute>
            } 
          />
          <Route 
            path="ai-chat" 
            element={
              <PrivateRoute>
                <StudentDashboard />
              </PrivateRoute>
            } 
          />
          
          {/* Internal/Utility Routes wrapped in layout */}
          <Route path="colleges" element={<CollegeDiscovery />} />
          <Route 
            path="college-finder" 
            element={
              <PrivateRoute>
                <CollegeFinder />
              </PrivateRoute>
            } 
          />
          <Route 
            path="college/:id" 
            element={
              <PrivateRoute>
                <CollegeDetails />
              </PrivateRoute>
            } 
          />
          <Route 
            path="compare" 
            element={
              <PrivateRoute>
                <Compare />
              </PrivateRoute>
            } 
          />
          <Route 
            path="wishlist" 
            element={
              <PrivateRoute>
                <Wishlist />
              </PrivateRoute>
            } 
          />
          <Route 
            path="ai-recommend" 
            element={
              <PrivateRoute>
                <AIRecommend />
              </PrivateRoute>
            } 
          />
          <Route 
            path="profile" 
            element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            } 
          />
        </Route>

        {/* Auth Routes (Standalone if needed, though chatbot has its own auth) */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Admin Dashboard (Standalone) */}
        <Route 
          path="/admin" 
          element={
            <PrivateRoute role="admin">
              <AdminDashboard />
            </PrivateRoute>
          } 
        />
        
        {/* Student Dashboard (Standalone) */}
        <Route 
          path="/student" 
          element={
            <PrivateRoute role="student">
              <StudentDashboard />
            </PrivateRoute>
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;
