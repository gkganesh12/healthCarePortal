import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Resources from './pages/Resources';
import Contact from './pages/Contact';
import Services from './pages/Services';
import ActivityLogs from './pages/ActivityLogs';
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import AdminAppointments from './pages/AdminAppointments';
import AdminReports from './pages/AdminReports';
import DoctorDashboard from './pages/DoctorDashboard';
import DoctorAppointments from './pages/DoctorAppointments';
import DoctorPatients from './pages/DoctorPatients';
import PrescriptionManager from './pages/PrescriptionManager';
import DoctorAvailability from './pages/DoctorAvailability';
import Appointments from './pages/Appointments';
import MedicalHistory from './pages/MedicalHistory';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/services" element={<Services />} />
            <Route path="/activity-logs" element={<ActivityLogs />} />
            
            {/* Admin Routes */}
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<AdminUsers />} />
            <Route path="/admin/appointments" element={<AdminAppointments />} />
            <Route path="/admin/reports" element={<AdminReports />} />
            
            {/* Doctor Routes */}
            <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
            <Route path="/doctor/appointments" element={<DoctorAppointments />} />
            <Route path="/doctor/patients" element={<DoctorPatients />} />
            <Route path="/doctor/prescriptions" element={<PrescriptionManager />} />
            <Route path="/doctor/availability" element={<DoctorAvailability />} />
            
            {/* Patient Routes */}
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/medical-history" element={<MedicalHistory />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
