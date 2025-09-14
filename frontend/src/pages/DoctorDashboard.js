import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { doctorAPI } from '../services/api';

const DoctorDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [recentAppointments, setRecentAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      // Set mock data for doctor dashboard
      setStats({
        appointments: {
          total: 12,
          upcoming: 8,
          today: 4,
          byStatus: [
            { status: 'completed', count: 25 },
            { status: 'confirmed', count: 8 },
            { status: 'scheduled', count: 7 },
            { status: 'cancelled', count: 5 }
          ]
        },
        patients: {
          total: 32,
          new: 4,
          returning: 28
        }
      });
      
      // Set mock recent appointments
      setRecentAppointments([
        {
          id: 1,
          patient_name: 'John Smith',
          patient_email: 'john@example.com',
          appointment_date: new Date().toISOString().split('T')[0],
          appointment_time: '10:00',
          status: 'confirmed',
          reason: 'Regular checkup and blood pressure monitoring'
        },
        {
          id: 2,
          patient_name: 'Sarah Johnson',
          patient_email: 'sarah@example.com',
          appointment_date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
          appointment_time: '14:30',
          status: 'scheduled',
          reason: 'Follow-up consultation for diabetes management'
        },
        {
          id: 3,
          patient_name: 'Mike Davis',
          patient_email: 'mike@example.com',
          appointment_date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
          appointment_time: '09:15',
          status: 'completed',
          reason: 'Chest pain evaluation and ECG'
        }
      ]);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (!user || user.role !== 'doctor') {
    return (
      <div className="container" style={{ padding: '2rem 0' }}>
        <div className="alert alert-danger">
          <i className="fas fa-exclamation-triangle"></i>
          Access denied. Doctor privileges required.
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
          <i className="fas fa-stethoscope"></i>
          Doctor Dashboard
        </h1>
        <p>Welcome back, Dr. {user.name}! Here's your practice overview.</p>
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
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
                <i className="fas fa-calendar-alt"></i>
              </div>
              <div className="stat-content">
                <h3>{stats.appointments.today}</h3>
                <p>Today's Appointments</p>
                <small>{stats.appointments.upcoming} upcoming</small>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)' }}>
                <i className="fas fa-clock"></i>
              </div>
              <div className="stat-content">
                <h3>3</h3>
                <p>Pending Approvals</p>
                <small>Require your review</small>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
                <i className="fas fa-calendar-day"></i>
              </div>
              <div className="stat-content">
                <h3>{stats.appointments.today}</h3>
                <p>Today's Appointments</p>
                <small>{stats.appointments.upcoming} upcoming</small>
                <small>Scheduled for today</small>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
                <i className="fas fa-user-injured"></i>
              </div>
              <div className="stat-content">
                <h3>{stats.patients.total}</h3>
                <p>Total Patients</p>
                <small>Under your care</small>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' }}>
                <i className="fas fa-check-circle"></i>
              </div>
              <div className="stat-content">
                <h3>{stats.appointments.byStatus.find(s => s.status === 'completed')?.count || 0}</h3>
                <p>Completed</p>
                <small>This month</small>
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
                <Link to="/doctor/appointments" className="action-btn">
                  <i className="fas fa-calendar-alt"></i>
                  <span>View Appointments</span>
                </Link>
                <Link to="/doctor/appointments?filter=pending_approval" className="action-btn" style={{ borderColor: '#ffc107', color: '#ffc107' }}>
                  <i className="fas fa-clock"></i>
                  <span>Review Approvals (3)</span>
                </Link>
                <Link to="/doctor/patients" className="btn btn-outline-primary">
                  <i className="fas fa-users me-2"></i>
                  View All Patients
                </Link>
                <Link to="/doctor/prescriptions" className="btn btn-outline-success">
                  <i className="fas fa-prescription-bottle me-2"></i>
                  Manage Prescriptions
                </Link>
                <button onClick={loadDashboardData} className="action-btn">
                  <i className="fas fa-sync-alt"></i>
                  <span>Refresh Data</span>
                </button>
              </div>
            </div>
          </div>

          {/* Recent Appointments */}
          <div className="card">
            <div className="card-header">
              <h3>Recent Appointments</h3>
              <a href="/doctor-appointments" className="btn btn-sm btn-primary">View All</a>
            </div>
            <div className="card-body">
              {recentAppointments.length > 0 ? (
                <div className="table-responsive">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Patient</th>
                        <th>Date & Time</th>
                        <th>Status</th>
                        <th>Reason</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentAppointments.map(apt => (
                        <tr key={apt.id}>
                          <td>
                            <strong>{apt.patient_name}</strong>
                            <br />
                            <small className="text-muted">{apt.patient_email}</small>
                          </td>
                          <td>
                            <div>
                              <strong>{new Date(apt.appointment_date).toLocaleDateString()}</strong>
                              <br />
                              <small>{apt.appointment_time}</small>
                            </div>
                          </td>
                          <td>
                            <span className={`badge badge-${
                              apt.status === 'completed' ? 'success' :
                              apt.status === 'confirmed' ? 'info' :
                              apt.status === 'cancelled' ? 'danger' : 'warning'
                            }`}>
                              {apt.status}
                            </span>
                          </td>
                          <td>
                            <div style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {apt.reason}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '2rem' }}>
                  <i className="fas fa-calendar-times fa-3x text-muted"></i>
                  <p className="text-muted">No recent appointments found.</p>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default DoctorDashboard;
