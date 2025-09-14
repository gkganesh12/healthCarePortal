import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'patient'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (!acceptTerms) {
      setError('Please accept the terms and conditions');
      return;
    }

    setLoading(true);

    try {
      const result = await register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role
      });
      if (result.success) {
        navigate('/');
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container" style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg,rgb(234, 153, 102) 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem 1rem'
    }}>
      <div className="auth-card" style={{
        maxWidth: '450px',
        width: '100%',
        background: 'white',
        borderRadius: '20px',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
        overflow: 'hidden',
        animation: 'slideUp 0.6s ease-out'
      }}>
        <div className="auth-header" style={{
          padding: '3rem 2rem 2rem',
          textAlign: 'center',
          background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
          color: 'white',
          position: 'relative'
        }}>
          <div style={{ 
            width: '100px', 
            height: '100px', 
            background: 'rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(10px)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.5rem',
            fontSize: '2.5rem',
            color: 'white',
            border: '3px solid rgba(255, 255, 255, 0.3)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
          }}>
            <i className="fas fa-user-plus"></i>
          </div>
          <h2 style={{ 
            color: 'white',
            fontSize: '2rem',
            fontWeight: '700',
            margin: '0 0 0.5rem 0',
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
          }}>Join Health Care Portal</h2>
          <p style={{
            fontSize: '1.1rem',
            margin: '0',
            opacity: '0.9',
            fontWeight: '400',
            letterSpacing: '0.5px'
          }}>Create your account to get started with premium healthcare</p>
          <div style={{
            position: 'absolute',
            bottom: '-10px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '60px',
            height: '20px',
            background: 'white',
            borderRadius: '20px 20px 0 0'
          }}></div>
        </div>

        {error && (
          <div className="alert alert-error">
            <i className="fas fa-exclamation-circle"></i>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ padding: '2rem' }}>
          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label className="form-label" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '0.75rem',
              fontWeight: '600',
              color: '#2d3748',
              fontSize: '0.95rem'
            }}>
              <i className="fas fa-user" style={{ color: '#ff6b6b' }}></i>
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter your full name"
              required
              style={{
                padding: '0.875rem 1rem',
                border: '2px solid #e2e8f0',
                borderRadius: '12px',
                fontSize: '1rem',
                transition: 'all 0.3s ease',
                background: '#f8fafc'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#ff6b6b';
                e.target.style.background = 'white';
                e.target.style.boxShadow = '0 0 0 3px rgba(255, 107, 107, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e2e8f0';
                e.target.style.background = '#f8fafc';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label className="form-label" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '0.75rem',
              fontWeight: '600',
              color: '#2d3748',
              fontSize: '0.95rem'
            }}>
              <i className="fas fa-envelope" style={{ color: '#ff6b6b' }}></i>
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter your email"
              required
              style={{
                padding: '0.875rem 1rem',
                border: '2px solid #e2e8f0',
                borderRadius: '12px',
                fontSize: '1rem',
                transition: 'all 0.3s ease',
                background: '#f8fafc'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#ff6b6b';
                e.target.style.background = 'white';
                e.target.style.boxShadow = '0 0 0 3px rgba(255, 107, 107, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e2e8f0';
                e.target.style.background = '#f8fafc';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label className="form-label" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '0.75rem',
              fontWeight: '600',
              color: '#2d3748',
              fontSize: '0.95rem'
            }}>
              <i className="fas fa-lock" style={{ color: '#ff6b6b' }}></i>
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="form-control"
              placeholder="Create a password"
              required
              style={{
                padding: '0.875rem 1rem',
                border: '2px solid #e2e8f0',
                borderRadius: '12px',
                fontSize: '1rem',
                transition: 'all 0.3s ease',
                background: '#f8fafc'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#ff6b6b';
                e.target.style.background = 'white';
                e.target.style.boxShadow = '0 0 0 3px rgba(255, 107, 107, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e2e8f0';
                e.target.style.background = '#f8fafc';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label className="form-label" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '0.75rem',
              fontWeight: '600',
              color: '#2d3748',
              fontSize: '0.95rem'
            }}>
              <i className="fas fa-lock" style={{ color: '#ff6b6b' }}></i>
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="form-control"
              placeholder="Confirm your password"
              required
              style={{
                padding: '0.875rem 1rem',
                border: '2px solid #e2e8f0',
                borderRadius: '12px',
                fontSize: '1rem',
                transition: 'all 0.3s ease',
                background: '#f8fafc'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#ff6b6b';
                e.target.style.background = 'white';
                e.target.style.boxShadow = '0 0 0 3px rgba(255, 107, 107, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e2e8f0';
                e.target.style.background = '#f8fafc';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label className="form-label" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '0.75rem',
              fontWeight: '600',
              color: '#2d3748',
              fontSize: '0.95rem'
            }}>
              <i className="fas fa-user-tag" style={{ color: '#ff6b6b' }}></i>
              Account Type
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="form-control"
              required
              style={{
                padding: '0.875rem 1rem',
                border: '2px solid #e2e8f0',
                borderRadius: '12px',
                fontSize: '1rem',
                transition: 'all 0.3s ease',
                background: '#f8fafc',
                cursor: 'pointer'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#ff6b6b';
                e.target.style.background = 'white';
                e.target.style.boxShadow = '0 0 0 3px rgba(255, 107, 107, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e2e8f0';
                e.target.style.background = '#f8fafc';
                e.target.style.boxShadow = 'none';
              }}
            >
              <option value="patient">👤 Patient - Book appointments and manage health records</option>
              <option value="doctor">👨‍⚕️ Doctor - Manage appointments and patient care</option>
              <option value="admin">👨‍💼 Admin - System administration and user management</option>
            </select>
          </div>

          <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input
              type="checkbox"
              id="acceptTerms"
              checked={acceptTerms}
              onChange={(e) => setAcceptTerms(e.target.checked)}
              style={{ width: '18px', height: '18px' }}
            />
            <label htmlFor="acceptTerms" style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>
              I agree to the{' '}
              <Link 
                to="/terms" 
                style={{ 
                  color: 'var(--primary-color)', 
                  textDecoration: 'underline' 
                }}
              >
                Terms and Conditions
              </Link>
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-success"
            style={{ 
              width: '100%', 
              padding: '1rem 2rem',
              background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
              border: 'none',
              borderRadius: '12px',
              fontSize: '1.1rem',
              fontWeight: '600',
              color: 'white',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(255, 107, 107, 0.4)',
              transform: loading ? 'none' : 'translateY(0)',
              opacity: loading ? 0.7 : 1
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 20px rgba(255, 107, 107, 0.6)';
              }
            }}
            onMouseLeave={(e) => {
              if (!loading) {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 15px rgba(255, 107, 107, 0.4)';
              }
            }}
          >
            {loading ? (
              <>
                <div className="loading" style={{ marginRight: '0.5rem' }}></div>
                Creating Account...
              </>
            ) : (
              <>
                <i className="fas fa-user-plus" style={{ marginRight: '0.5rem' }}></i>
                Create Account
              </>
            )}
          </button>
        </form>

        <div style={{ 
          textAlign: 'center', 
          padding: '1.5rem 2rem 2rem',
          background: '#f8fafc',
          borderTop: '1px solid #e2e8f0'
        }}>
          <p style={{ 
            color: '#64748b',
            margin: '0',
            fontSize: '0.95rem'
          }}>
            Already have an account?{' '}
            <Link
              to="/login"
              style={{ 
                color: '#ff6b6b', 
                textDecoration: 'none',
                fontWeight: '600',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.textDecoration = 'underline';
                e.target.style.color = '#ee5a24';
              }}
              onMouseLeave={(e) => {
                e.target.style.textDecoration = 'none';
                e.target.style.color = '#ff6b6b';
              }}
            >
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
