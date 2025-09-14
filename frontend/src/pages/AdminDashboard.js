import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(true);
      // Mock admin statistics data
      const mockStats = {
        users: {
          total: 127,
          recent: 8,
          byRole: [
            { role: 'patient', count: 89 },
            { role: 'doctor', count: 32 },
            { role: 'admin', count: 6 }
          ]
        },
        appointments: {
          total: 456,
          recent: 23,
          byStatus: [
            { status: 'completed', count: 234 },
            { status: 'confirmed', count: 89 },
            { status: 'pending', count: 67 },
            { status: 'cancelled', count: 66 }
          ]
        }
      };
      setStats(mockStats);
      setError('');
    } catch (error) {
      console.error('Error loading stats:', error);
      setError('Failed to load statistics');
    } finally {
      setLoading(false);
    }
  };

  if (!user || user.role !== 'admin') {
    return (
      <div className="container" style={{ padding: '2rem 0' }}>
        <div className="alert alert-danger">
          <i className="fas fa-exclamation-triangle"></i>
          Access denied. Admin privileges required.
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container" style={{ padding: '2rem 0', textAlign: 'center' }}>
        <div className="loading-spinner">
          <i className="fas fa-spinner fa-spin fa-2x"></i>
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <div className="page-header">
        <h1>
          <i className="fas fa-tachometer-alt"></i>
          Admin Dashboard
        </h1>
        <p>Welcome back, {user.name}! Here's your system overview.</p>
      </div>

      {error && (
        <div className="alert alert-danger">
          <i className="fas fa-exclamation-triangle"></i>
          {error}
        </div>
      )}

      {stats && (
        <>
          {/* Statistics Cards */}
          <div className="stats-grid" style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '1.5rem',
            marginBottom: '2rem'
          }}>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                <i className="fas fa-users"></i>
              </div>
              <div className="stat-content">
                <h3>{stats.users.total}</h3>
                <p>Total Users</p>
                <small>+{stats.users.recent} this week</small>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
                <i className="fas fa-calendar-alt"></i>
              </div>
              <div className="stat-content">
                <h3>{stats.appointments.total}</h3>
                <p>Total Appointments</p>
                <small>+{stats.appointments.recent} this week</small>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
                <i className="fas fa-user-md"></i>
              </div>
              <div className="stat-content">
                <h3>{stats.users.byRole.find(r => r.role === 'doctor')?.count || 0}</h3>
                <p>Doctors</p>
                <small>Active healthcare providers</small>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' }}>
                <i className="fas fa-user-injured"></i>
              </div>
              <div className="stat-content">
                <h3>{stats.users.byRole.find(r => r.role === 'patient')?.count || 0}</h3>
                <p>Patients</p>
                <small>Registered patients</small>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card" style={{ marginBottom: '2rem' }}>
            <div className="card-header">
              <h3>Quick Actions</h3>
            </div>
            <div className="card-body">
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
                gap: '1rem' 
              }}>
                <Link to="/admin/users" className="action-btn">
                  <i className="fas fa-users"></i>
                  <span>Manage Users</span>
                </Link>
                <Link to="/admin/appointments" className="action-btn">
                  <i className="fas fa-calendar-alt"></i>
                  <span>View Appointments</span>
                </Link>
                <Link to="/admin/reports" className="action-btn">
                  <i className="fas fa-chart-line"></i>
                  <span>System Reports</span>
                </Link>
                <button onClick={loadStats} className="action-btn">
                  <i className="fas fa-sync-alt"></i>
                  <span>Refresh Data</span>
                </button>
              </div>
            </div>
          </div>

          {/* User Distribution */}
          <div className="row">
            <div className="col-md-6">
              <div className="card">
                <div className="card-header">
                  <h3>User Distribution</h3>
                </div>
                <div className="card-body">
                  {stats.users.byRole.map(roleData => (
                    <div key={roleData.role} className="role-stat">
                      <div className="role-info">
                        <span className="role-name">
                          <i className={`fas ${
                            roleData.role === 'admin' ? 'fa-user-shield' :
                            roleData.role === 'doctor' ? 'fa-user-md' : 'fa-user'
                          }`}></i>
                          {roleData.role.charAt(0).toUpperCase() + roleData.role.slice(1)}s
                        </span>
                        <span className="role-count">{roleData.count}</span>
                      </div>
                      <div className="role-bar">
                        <div 
                          className="role-fill" 
                          style={{ 
                            width: `${(roleData.count / stats.users.total) * 100}%`,
                            background: roleData.role === 'admin' ? '#f59e0b' :
                                       roleData.role === 'doctor' ? '#10b981' : '#3b82f6'
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card">
                <div className="card-header">
                  <h3>Appointment Status</h3>
                </div>
                <div className="card-body">
                  {stats.appointments.byStatus.map(statusData => (
                    <div key={statusData.status} className="status-stat">
                      <div className="status-info">
                        <span className="status-name">
                          <i className={`fas ${
                            statusData.status === 'completed' ? 'fa-check-circle' :
                            statusData.status === 'confirmed' ? 'fa-calendar-check' :
                            statusData.status === 'cancelled' ? 'fa-times-circle' : 'fa-clock'
                          }`}></i>
                          {statusData.status.charAt(0).toUpperCase() + statusData.status.slice(1)}
                        </span>
                        <span className="status-count">{statusData.count}</span>
                      </div>
                      <div className="status-bar">
                        <div 
                          className="status-fill" 
                          style={{ 
                            width: `${(statusData.count / stats.appointments.total) * 100}%`,
                            background: statusData.status === 'completed' ? '#10b981' :
                                       statusData.status === 'confirmed' ? '#3b82f6' :
                                       statusData.status === 'cancelled' ? '#ef4444' : '#f59e0b'
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AdminDashboard;
