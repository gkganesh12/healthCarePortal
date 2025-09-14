import React, { useState } from 'react';
import { messagesAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { user, isAuthenticated } = useAuth();

  React.useEffect(() => {
    if (isAuthenticated && user) {
      setFormData(prev => ({
        ...prev,
        name: user.name,
        email: user.email
      }));
    }
  }, [isAuthenticated, user]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await messagesAPI.create(formData);
      setSuccess('Message sent successfully! We will get back to you soon.');
      if (!isAuthenticated) {
        setFormData({ name: '', email: '', message: '' });
      } else {
        setFormData(prev => ({ ...prev, message: '' }));
      }
    } catch (error) {
      setError('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'white',
      padding: '2rem 0'
    }}>
      <div className="container">
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          {/* Hero Section */}
          <div style={{ 
            textAlign: 'center', 
            marginBottom: '4rem',
            color: '#2d3748'
          }}>
            <div style={{
              width: '120px',
              height: '120px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 2rem',
              fontSize: '3rem',
              color: 'white',
              border: '3px solid #e2e8f0',
              boxShadow: '0 8px 32px rgba(102, 126, 234, 0.2)'
            }}>
              <i className="fas fa-headset"></i>
            </div>
            <h1 style={{ 
              fontSize: '3rem', 
              fontWeight: '700', 
              marginBottom: '1rem',
              textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
            }}>
              Get In Touch
            </h1>
            <p style={{ 
              fontSize: '1.4rem', 
              opacity: '1',
              maxWidth: '700px',
              margin: '0 auto',
              lineHeight: '1.7',
              fontWeight: '500',
              color: '#64748b',
              background: '#f8fafc',
              padding: '1rem 2rem',
              borderRadius: '50px',
              border: '2px solid #e2e8f0'
            }}>
              Have questions or need support? Our healthcare team is here to help you 24/7!
            </p>
          </div>

          {/* Main Content Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '3rem',
            alignItems: 'start'
          }}>
            {/* Contact Form */}
            <div style={{
              background: 'white',
              borderRadius: '20px',
              padding: '3rem',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
              backdropFilter: 'blur(10px)'
            }}>
              <div style={{ marginBottom: '2rem' }}>
                <h2 style={{
                  fontSize: '1.8rem',
                  fontWeight: '700',
                  color: '#2d3748',
                  marginBottom: '0.5rem'
                }}>Send us a Message</h2>
                <p style={{
                  color: '#64748b',
                  fontSize: '1rem'
                }}>Fill out the form below and we'll get back to you as soon as possible.</p>
              </div>

              {success && (
                <div style={{
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  color: 'white',
                  padding: '1rem 1.5rem',
                  borderRadius: '12px',
                  marginBottom: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)'
                }}>
                  <i className="fas fa-check-circle" style={{ fontSize: '1.2rem' }}></i>
                  {success}
                </div>
              )}

              {error && (
                <div style={{
                  background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                  color: 'white',
                  padding: '1rem 1.5rem',
                  borderRadius: '12px',
                  marginBottom: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  boxShadow: '0 4px 15px rgba(239, 68, 68, 0.3)'
                }}>
                  <i className="fas fa-exclamation-circle" style={{ fontSize: '1.2rem' }}></i>
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gap: '1.5rem', marginBottom: '1.5rem' }}>
                  <div className="form-group">
                    <label style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      marginBottom: '0.75rem',
                      fontWeight: '600',
                      color: '#2d3748',
                      fontSize: '0.95rem'
                    }}>
                      <i className="fas fa-user" style={{ color: '#667eea' }}></i>
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      disabled={isAuthenticated}
                      placeholder="Enter your full name"
                      style={{
                        width: '100%',
                        padding: '0.875rem 1rem',
                        border: '2px solid #e2e8f0',
                        borderRadius: '12px',
                        fontSize: '1rem',
                        transition: 'all 0.3s ease',
                        background: isAuthenticated ? '#f1f5f9' : '#f8fafc'
                      }}
                      onFocus={(e) => {
                        if (!isAuthenticated) {
                          e.target.style.borderColor = '#667eea';
                          e.target.style.background = 'white';
                          e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
                        }
                      }}
                      onBlur={(e) => {
                        if (!isAuthenticated) {
                          e.target.style.borderColor = '#e2e8f0';
                          e.target.style.background = '#f8fafc';
                          e.target.style.boxShadow = 'none';
                        }
                      }}
                    />
                  </div>

                  <div className="form-group">
                    <label style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      marginBottom: '0.75rem',
                      fontWeight: '600',
                      color: '#2d3748',
                      fontSize: '0.95rem'
                    }}>
                      <i className="fas fa-envelope" style={{ color: '#667eea' }}></i>
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      disabled={isAuthenticated}
                      placeholder="Enter your email"
                      style={{
                        width: '100%',
                        padding: '0.875rem 1rem',
                        border: '2px solid #e2e8f0',
                        borderRadius: '12px',
                        fontSize: '1rem',
                        transition: 'all 0.3s ease',
                        background: isAuthenticated ? '#f1f5f9' : '#f8fafc'
                      }}
                      onFocus={(e) => {
                        if (!isAuthenticated) {
                          e.target.style.borderColor = '#667eea';
                          e.target.style.background = 'white';
                          e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
                        }
                      }}
                      onBlur={(e) => {
                        if (!isAuthenticated) {
                          e.target.style.borderColor = '#e2e8f0';
                          e.target.style.background = '#f8fafc';
                          e.target.style.boxShadow = 'none';
                        }
                      }}
                    />
                  </div>

                  <div className="form-group">
                    <label style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      marginBottom: '0.75rem',
                      fontWeight: '600',
                      color: '#2d3748',
                      fontSize: '0.95rem'
                    }}>
                      <i className="fas fa-comment" style={{ color: '#667eea' }}></i>
                      Message
                    </label>
                    <textarea
                      name="message"
                      rows={6}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us how we can help you..."
                      style={{
                        width: '100%',
                        padding: '0.875rem 1rem',
                        border: '2px solid #e2e8f0',
                        borderRadius: '12px',
                        fontSize: '1rem',
                        transition: 'all 0.3s ease',
                        background: '#f8fafc',
                        resize: 'vertical',
                        minHeight: '120px'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#667eea';
                        e.target.style.background = 'white';
                        e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = '#e2e8f0';
                        e.target.style.background = '#f8fafc';
                        e.target.style.boxShadow = 'none';
                      }}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    width: '100%',
                    padding: '1rem 2rem',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    border: 'none',
                    borderRadius: '12px',
                    fontSize: '1.1rem',
                    fontWeight: '600',
                    color: 'white',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                    transform: loading ? 'none' : 'translateY(0)',
                    opacity: loading ? 0.7 : 1
                  }}
                  onMouseEnter={(e) => {
                    if (!loading) {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.6)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!loading) {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
                    }
                  }}
                >
                  {loading ? (
                    <>
                      <div className="loading" style={{ marginRight: '0.5rem' }}></div>
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-paper-plane" style={{ marginRight: '0.5rem' }}></i>
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '2rem'
            }}>
              {/* Contact Info Cards */}
              <div style={{
                background: 'rgba(255, 255, 255, 0.95)',
                borderRadius: '20px',
                padding: '2.5rem',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
                backdropFilter: 'blur(10px)'
              }}>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  color: '#2d3748',
                  marginBottom: '1.5rem'
                }}>Contact Information</h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{
                      width: '50px',
                      height: '50px',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.2rem',
                      color: 'white'
                    }}>
                      <i className="fas fa-envelope"></i>
                    </div>
                    <div>
                      <h4 style={{ fontSize: '1rem', fontWeight: '600', margin: '0', color: '#2d3748' }}>Email Support</h4>
                      <p style={{ margin: '0', color: '#64748b', fontSize: '0.9rem' }}>support@healthcareportal.com</p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{
                      width: '50px',
                      height: '50px',
                      background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.2rem',
                      color: 'white'
                    }}>
                      <i className="fas fa-phone"></i>
                    </div>
                    <div>
                      <h4 style={{ fontSize: '1rem', fontWeight: '600', margin: '0', color: '#2d3748' }}>Phone Support</h4>
                      <p style={{ margin: '0', color: '#64748b', fontSize: '0.9rem' }}>+1 (555) 123-4567</p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{
                      width: '50px',
                      height: '50px',
                      background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.2rem',
                      color: 'white'
                    }}>
                      <i className="fas fa-clock"></i>
                    </div>
                    <div>
                      <h4 style={{ fontSize: '1rem', fontWeight: '600', margin: '0', color: '#2d3748' }}>Response Time</h4>
                      <p style={{ margin: '0', color: '#64748b', fontSize: '0.9rem' }}>Within 24 hours</p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{
                      width: '50px',
                      height: '50px',
                      background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.2rem',
                      color: 'white'
                    }}>
                      <i className="fas fa-map-marker-alt"></i>
                    </div>
                    <div>
                      <h4 style={{ fontSize: '1rem', fontWeight: '600', margin: '0', color: '#2d3748' }}>Office Location</h4>
                      <p style={{ margin: '0', color: '#64748b', fontSize: '0.9rem' }}>123 Healthcare Ave, Medical City</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Emergency Contact */}
              <div style={{
                background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
                borderRadius: '20px',
                padding: '2.5rem',
                color: 'white',
                textAlign: 'center',
                boxShadow: '0 20px 40px rgba(255, 107, 53, 0.4)',
                border: '2px solid rgba(255, 255, 255, 0.2)',
                position: 'relative',
                overflow: 'hidden'
              }}>
                {/* Animated pulse effect */}
                <div style={{
                  position: 'absolute',
                  top: '-50%',
                  left: '-50%',
                  width: '200%',
                  height: '200%',
                  background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
                  animation: 'pulse 3s ease-in-out infinite'
                }}></div>
                
                <div style={{
                  width: '80px',
                  height: '80px',
                  background: 'rgba(255, 255, 255, 0.25)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem',
                  fontSize: '2rem',
                  border: '3px solid rgba(255, 255, 255, 0.3)',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                  position: 'relative',
                  zIndex: 1
                }}>
                  <i className="fas fa-phone-alt" style={{ 
                    animation: 'bounce 2s ease-in-out infinite' 
                  }}></i>
                </div>
                
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <h3 style={{ 
                    fontSize: '1.5rem', 
                    fontWeight: '700', 
                    marginBottom: '1rem',
                    textShadow: '0 2px 4px rgba(0, 0, 0, 0.2)'
                  }}>🚨 Emergency Hotline</h3>
                  
                  <div style={{
                    background: 'rgba(255, 255, 255, 0.2)',
                    borderRadius: '15px',
                    padding: '1rem 1.5rem',
                    margin: '1rem 0',
                    backdropFilter: 'blur(5px)',
                    border: '1px solid rgba(255, 255, 255, 0.3)'
                  }}>
                    <p style={{ 
                      fontSize: '1.3rem', 
                      fontWeight: '700', 
                      margin: '0',
                      letterSpacing: '1px'
                    }}>📞 911</p>
                    <p style={{ 
                      fontSize: '1.1rem', 
                      fontWeight: '600', 
                      margin: '0.5rem 0 0',
                      opacity: '0.95'
                    }}>+1 2345678-HELP</p>
                  </div>
                  
                  <p style={{ 
                    fontSize: '1rem', 
                    opacity: '0.95', 
                    margin: '1rem 0 0',
                    fontWeight: '500',
                    lineHeight: '1.4'
                  }}>⏰ Available 24/7 for medical emergencies</p>
                  
                  <div style={{
                    marginTop: '1.5rem',
                    fontSize: '0.9rem',
                    opacity: '0.9',
                    fontStyle: 'italic'
                  }}>
                    For life-threatening situations, call immediately
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
