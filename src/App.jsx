import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';

import Navbar from './Navbar';
import AdminDashboard from './pages/AdminDashboard';
import StudentDashboard from './pages/StudentDashboard';
import NoticeBoard from './components/Digital Notice Board/NoticeBoard';
import RoomAllocation from './components/RoomAllocation/RoomAllocation';
import ComplaintForm from './components/ComplaintManage/ComplaintForm';
import VisitorLog from './components/Visitor Logs/VisitorLog';
import MaintenanceForm from './components/Maintenance Requests/MaintenanceForm';
import EventBoard from './components/Event Management/EventBoard';
import CompatibilityForm from './components/Student Compatibility Matching/CompatibilityForm';
import Gallery from './components/Gallery';
import Welcome from './pages/Welcome';
import ChooseRole from './pages/ChooseRole';
import QueryPage from './pages/QueryPage';
import ReviewQueries from './components/Query/ReviewQueries';
import HostelHome from './pages/HostelHome';

import { QueryProvider } from './context/QueryContext';
import AboutHostel from './pages/AboutHostel';
import ContactPage from './pages/ContactPage';
import StudentLogin from './pages/StudentLogin';
import StudentRegister from './pages/StudentRegister';
import AdminLogin from './pages/AdminLogin';
import AdminRegister from './pages/AdminRegister';
import Profile from './pages/Profile';
import AuthContext from './context/AuthContext';


function AppContent() {
  const location = useLocation();
  const isDashboardLayout =
    !['/', '/choose-role', '/welcome'].includes(location.pathname);

  return (
    <div
      className={`min-h-screen ${isDashboardLayout ? 'bg-cover bg-center' : ''}`}
      style={isDashboardLayout ? { backgroundImage: `url('/background.jpg')` } : {}}
    >
      {/* Always show Navbar */}
      <Navbar />

      <div className={isDashboardLayout ? 'backdrop-blur-sm bg-black/70 min-h-screen' : ''}>
        <div className=" mx-auto w-full">
          <Routes>
            {/*Home Page */}
            <Route path="/" element={<HostelHome />} />

            {/*Choose Role */}
            <Route path="/choose-role" element={<ChooseRole />} />

            {/* Welcome Page with Gallery */}
            <Route
              path="/welcome"
              element={
                <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-purple-500">
                  <Welcome />
                  <div className="w-auto mx-auto px-4 py-10">
                    <Gallery />
                  </div>
                </div>
              }
            />

            {/* ✅ Admin Dashboard Routes */}
            <Route path="/admin" element={<AdminDashboard />}>
              <Route path="room" element={<RoomAllocation />} />
              <Route path="complaints" element={<ComplaintForm />} />
              <Route path="visitors" element={<VisitorLog />} />
              <Route path="maintenance" element={<MaintenanceForm />} />
              <Route path="notices" element={<NoticeBoard />} />
              <Route path="events" element={<EventBoard />} />
              <Route path="review-queries" element={<ReviewQueries />} />
            </Route>

            {/* ✅ Student Dashboard Routes */}
            <Route path="/student" element={<StudentDashboard />}>
              <Route path="room" element={<RoomAllocation />} />
              <Route path="complaints" element={<ComplaintForm />} />
              <Route path="notices" element={<NoticeBoard />} />
              <Route path="events" element={<EventBoard />} />
              <Route path="compatibility" element={<CompatibilityForm />} />
            </Route>

            {/* ✅ Common Pages */}
            <Route path="/notice" element={<NoticeBoard />} />
            <Route path="/query" element={<QueryPage />} />
            <Route path="/about" element={<AboutHostel />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/student-login" element={<StudentLogin />} />
            <Route path="/student-register" element={<StudentRegister />} />
            <Route path="/admin-login" element={<AdminLogin />} />
            <Route path="/admin-register" element={<AdminRegister />} />
            <Route path="/profile" element={<Profile />} />



            {/* Redirect anything else to Home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthContext>
      <QueryProvider>
        <Router>
          <AppContent />
        </Router>
      </QueryProvider>
    </AuthContext>
  );
}

export default App;



