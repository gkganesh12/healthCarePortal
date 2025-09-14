import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Logo */}
          <Link className="navbar-brand" to="/">
            <i className="fas fa-heartbeat me-2"></i>
            HealthcarePortal
          </Link>

          {/* Desktop Navigation */}
          <div className="navbar-nav" style={{ display: 'flex' }}>
            {/* Patient Navigation */}
            {user && user.role === 'patient' && (
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem',
                flexWrap: 'nowrap',
                overflow: 'hidden'
              }}>
                <Link
                  to="/"
                  className={`nav-link ${isActive('/') ? 'active' : ''}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    padding: '0.4rem 0.8rem',
                    borderRadius: '6px',
                    transition: 'all 0.2s ease',
                    backgroundColor: isActive('/') ? '#0d6efd' : 'transparent',
                    color: isActive('/') ? 'white' : '#333',
                    whiteSpace: 'nowrap',
                    fontSize: '0.9rem'
                  }}
                >
                  <i className="fas fa-home"></i>
                  <span>Home</span>
                </Link>
                <Link
                  to="/services"
                  className={`nav-link ${isActive('/services') ? 'active' : ''}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    padding: '0.4rem 0.8rem',
                    borderRadius: '6px',
                    transition: 'all 0.2s ease',
                    backgroundColor: isActive('/services') ? '#0d6efd' : 'transparent',
                    color: isActive('/services') ? 'white' : '#333',
                    whiteSpace: 'nowrap',
                    fontSize: '0.9rem'
                  }}
                >
                  <i className="fas fa-hospital"></i>
                  <span>Services</span>
                </Link>
                <Link
                  to="/resources"
                  className={`nav-link ${isActive('/resources') ? 'active' : ''}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    padding: '0.4rem 0.8rem',
                    borderRadius: '6px',
                    transition: 'all 0.2s ease',
                    backgroundColor: isActive('/resources') ? '#0d6efd' : 'transparent',
                    color: isActive('/resources') ? 'white' : '#333',
                    whiteSpace: 'nowrap',
                    fontSize: '0.9rem'
                  }}
                >
                  <i className="fas fa-book-medical"></i>
                  <span>Resources</span>
                </Link>
                <Link
                  to="/contact"
                  className={`nav-link ${isActive('/contact') ? 'active' : ''}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    padding: '0.4rem 0.8rem',
                    borderRadius: '6px',
                    transition: 'all 0.2s ease',
                    backgroundColor: isActive('/contact') ? '#0d6efd' : 'transparent',
                    color: isActive('/contact') ? 'white' : '#333',
                    whiteSpace: 'nowrap',
                    fontSize: '0.9rem'
                  }}
                >
                  <i className="fas fa-envelope"></i>
                  <span>Contact</span>
                </Link>
              </div>
            )}

            {/* General Navigation - Show for non-authenticated users */}
            {!user && (
              <>
                <Link
                  to="/"
                  className={`nav-link ${isActive('/') ? 'active' : ''}`}
                >
                  <i className="fas fa-home"></i>
                  Home
                </Link>
                <Link
                  to="/services"
                  className={`nav-link ${isActive('/services') ? 'active' : ''}`}
                >
                  <i className="fas fa-hospital"></i>
                  Services
                </Link>
                <Link
                  to="/resources"
                  className={`nav-link ${isActive('/resources') ? 'active' : ''}`}
                >
                  <i className="fas fa-book-medical"></i>
                  Resources
                </Link>
                <Link
                  to="/contact"
                  className={`nav-link ${isActive('/contact') ? 'active' : ''}`}
                >
                  <i className="fas fa-envelope"></i>
                  Contact
                </Link>
              </>
            )}

            {/* Admin Navigation */}
            {user && user.role === 'admin' && (
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem',
                flexWrap: 'nowrap',
                overflow: 'hidden'
              }}>
                <Link
                  to="/admin-dashboard"
                  className={`nav-link ${isActive('/admin-dashboard') ? 'active' : ''}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    padding: '0.4rem 0.8rem',
                    borderRadius: '6px',
                    transition: 'all 0.2s ease',
                    backgroundColor: isActive('/admin-dashboard') ? '#0d6efd' : 'transparent',
                    color: isActive('/admin-dashboard') ? 'white' : '#333',
                    whiteSpace: 'nowrap',
                    fontSize: '0.9rem'
                  }}
                >
                  <i className="fas fa-tachometer-alt"></i>
                  <span>Dashboard</span>
                </Link>
                <Link
                  to="/admin/users"
                  className={`nav-link ${isActive('/admin/users') ? 'active' : ''}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    padding: '0.4rem 0.8rem',
                    borderRadius: '6px',
                    transition: 'all 0.2s ease',
                    backgroundColor: isActive('/admin/users') ? '#0d6efd' : 'transparent',
                    color: isActive('/admin/users') ? 'white' : '#333',
                    whiteSpace: 'nowrap',
                    fontSize: '0.9rem'
                  }}
                >
                  <i className="fas fa-users"></i>
                  <span>Users</span>
                </Link>
                <Link
                  to="/admin/appointments"
                  className={`nav-link ${isActive('/admin/appointments') ? 'active' : ''}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    padding: '0.4rem 0.8rem',
                    borderRadius: '6px',
                    transition: 'all 0.2s ease',
                    backgroundColor: isActive('/admin/appointments') ? '#0d6efd' : 'transparent',
                    color: isActive('/admin/appointments') ? 'white' : '#333',
                    whiteSpace: 'nowrap',
                    fontSize: '0.9rem'
                  }}
                >
                  <i className="fas fa-calendar-alt"></i>
                  <span>Appointments</span>
                </Link>
                <Link
                  to="/admin/reports"
                  className={`nav-link ${isActive('/admin/reports') ? 'active' : ''}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    padding: '0.4rem 0.8rem',
                    borderRadius: '6px',
                    transition: 'all 0.2s ease',
                    backgroundColor: isActive('/admin/reports') ? '#0d6efd' : 'transparent',
                    color: isActive('/admin/reports') ? 'white' : '#333',
                    whiteSpace: 'nowrap',
                    fontSize: '0.9rem'
                  }}
                >
                  <i className="fas fa-chart-line"></i>
                  <span>Reports</span>
                </Link>
              </div>
            )}

            {/* Doctor Navigation */}
            {user && user.role === 'doctor' && (
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem',
                flexWrap: 'nowrap',
                overflow: 'hidden'
              }}>
                <Link
                  to="/doctor-dashboard"
                  className={`nav-link ${isActive('/doctor-dashboard') ? 'active' : ''}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    padding: '0.4rem 0.8rem',
                    borderRadius: '6px',
                    transition: 'all 0.2s ease',
                    backgroundColor: isActive('/doctor-dashboard') ? '#0d6efd' : 'transparent',
                    color: isActive('/doctor-dashboard') ? 'white' : '#333',
                    whiteSpace: 'nowrap',
                    fontSize: '0.9rem'
                  }}
                >
                  <i className="fas fa-tachometer-alt"></i>
                  <span>Dashboard</span>
                </Link>
                <Link
                  to="/doctor/appointments"
                  className={`nav-link ${isActive('/doctor/appointments') ? 'active' : ''}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    padding: '0.4rem 0.8rem',
                    borderRadius: '6px',
                    transition: 'all 0.2s ease',
                    backgroundColor: isActive('/doctor/appointments') ? '#0d6efd' : 'transparent',
                    color: isActive('/doctor/appointments') ? 'white' : '#333',
                    whiteSpace: 'nowrap',
                    fontSize: '0.9rem'
                  }}
                >
                  <i className="fas fa-calendar-alt"></i>
                  <span>Appointments</span>
                </Link>
                <Link
                  to="/doctor/patients"
                  className={`nav-link ${isActive('/doctor/patients') ? 'active' : ''}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    padding: '0.4rem 0.8rem',
                    borderRadius: '6px',
                    transition: 'all 0.2s ease',
                    backgroundColor: isActive('/doctor/patients') ? '#0d6efd' : 'transparent',
                    color: isActive('/doctor/patients') ? 'white' : '#333',
                    whiteSpace: 'nowrap',
                    fontSize: '0.9rem'
                  }}
                >
                  <i className="fas fa-users"></i>
                  <span>Patients</span>
                </Link>
                <Link
                  to="/doctor/prescriptions"
                  className={`nav-link ${isActive('/doctor/prescriptions') ? 'active' : ''}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    padding: '0.4rem 0.8rem',
                    borderRadius: '6px',
                    transition: 'all 0.2s ease',
                    backgroundColor: isActive('/doctor/prescriptions') ? '#0d6efd' : 'transparent',
                    color: isActive('/doctor/prescriptions') ? 'white' : '#333',
                    whiteSpace: 'nowrap',
                    fontSize: '0.9rem'
                  }}
                >
                  <i className="fas fa-prescription-bottle"></i>
                  <span>Prescriptions</span>
                </Link>
                <Link
                  to="/doctor/availability"
                  className={`nav-link ${isActive('/doctor/availability') ? 'active' : ''}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    padding: '0.4rem 0.8rem',
                    borderRadius: '6px',
                    transition: 'all 0.2s ease',
                    backgroundColor: isActive('/doctor/availability') ? '#0d6efd' : 'transparent',
                    color: isActive('/doctor/availability') ? 'white' : '#333',
                    whiteSpace: 'nowrap',
                    fontSize: '0.9rem'
                  }}
                >
                  <i className="fas fa-clock"></i>
                  <span>Availability</span>
                </Link>
              </div>
            )}


            {/* Auth Section */}
            {user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ color: 'var(--text-light)', fontWeight: '500' }}>
                  <i className={`fas ${user.role === 'admin' ? 'fa-user-shield' : user.role === 'doctor' ? 'fa-user-md' : 'fa-user'}`}></i> 
                  {user.name} ({user.role})
                </span>
                <button
                  onClick={logout}
                  className="btn btn-secondary"
                  style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                >
                  <i className="fas fa-sign-out-alt"></i>
                  Logout
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Link to="/login" className="btn btn-outline">
                  <i className="fas fa-sign-in-alt"></i>
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary">
                  <i className="fas fa-user-plus"></i>
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
