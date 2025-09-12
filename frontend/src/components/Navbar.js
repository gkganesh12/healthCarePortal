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
          <Link to="/" className="navbar-brand">
            <i className="fas fa-heartbeat"></i>
            HealthCare+
          </Link>

          {/* Desktop Navigation */}
          <div className="navbar-nav" style={{ display: 'flex' }}>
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

            {/* Authenticated User Links */}
            {user && (
              <Link
                to="/activity-logs"
                className={`nav-link ${isActive('/activity-logs') ? 'active' : ''}`}
              >
                <i className="fas fa-chart-line"></i>
                Activity
              </Link>
            )}

            {/* Auth Section */}
            {user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ color: 'var(--text-light)', fontWeight: '500' }}>
                  <i className="fas fa-user"></i> {user.name}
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
                <Link to="/login" className="nav-link">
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
