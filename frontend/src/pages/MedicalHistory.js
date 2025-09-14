import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { appointmentsAPI } from '../services/api';

const MedicalHistory = () => {
  const { user, isAuthenticated } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateRange, setDateRange] = useState('all');

  useEffect(() => {
    if (isAuthenticated) {
      loadMedicalHistory();
    }
  }, [isAuthenticated]);

  const loadMedicalHistory = async () => {
    try {
      setLoading(true);
      const response = await appointmentsAPI.getMyAppointments();
      setAppointments(response.data);
    } catch (error) {
      console.error('Error loading medical history:', error);
      setError('Failed to load medical history');
    } finally {
      setLoading(false);
    }
  };

  const getFilteredAppointments = () => {
    return appointments.filter(apt => {
      const matchesSearch = apt.doctor_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           apt.reason?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           apt.notes?.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || apt.status === statusFilter;
      
      let matchesDate = true;
      if (dateRange !== 'all') {
        const aptDate = new Date(apt.appointment_date);
        const today = new Date();
        
        switch (dateRange) {
          case 'last30':
            const thirtyDaysAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
            matchesDate = aptDate >= thirtyDaysAgo;
            break;
          case 'last90':
            const ninetyDaysAgo = new Date(today.getTime() - 90 * 24 * 60 * 60 * 1000);
            matchesDate = aptDate >= ninetyDaysAgo;
            break;
          case 'lastyear':
            const oneYearAgo = new Date(today.getTime() - 365 * 24 * 60 * 60 * 1000);
            matchesDate = aptDate >= oneYearAgo;
            break;
          default:
            matchesDate = true;
        }
      }
      
      return matchesSearch && matchesStatus && matchesDate;
    }).sort((a, b) => new Date(b.appointment_date) - new Date(a.appointment_date));
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (timeString) => {
    return new Date(`2000-01-01 ${timeString}`).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const getStatusBadge = (status) => {
    const statusClasses = {
      scheduled: 'badge-warning',
      confirmed: 'badge-info',
      completed: 'badge-success',
      cancelled: 'badge-danger'
    };
    return `badge ${statusClasses[status] || 'badge-secondary'}`;
  };

  if (!isAuthenticated) {
    return (
      <div className="container" style={{ padding: '2rem 0' }}>
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-icon">
              <i className="fas fa-file-medical"></i>
            </div>
            <h2>Medical History</h2>
            <p>Please log in to view your medical history</p>
          </div>
          <div className="auth-actions">
            <a href="/login" className="btn btn-primary">Login</a>
            <a href="/register" className="btn btn-outline">Register</a>
          </div>
        </div>
      </div>
    );
  }

  const filteredAppointments = getFilteredAppointments();
  const completedAppointments = filteredAppointments.filter(apt => apt.status === 'completed');

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <div className="page-header">
        <h1>
          <i className="fas fa-file-medical"></i>
          Medical History
        </h1>
        <p>Your complete medical appointment history</p>
      </div>

      {error && (
        <div className="alert alert-danger">
          <i className="fas fa-exclamation-triangle"></i>
          {error}
        </div>
      )}

      {/* Summary Stats */}
      <div className="stats-grid" style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '1rem',
        marginBottom: '2rem'
      }}>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
            <i className="fas fa-calendar-alt"></i>
          </div>
          <div className="stat-content">
            <h3>{appointments.length}</h3>
            <p>Total Appointments</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' }}>
            <i className="fas fa-check-circle"></i>
          </div>
          <div className="stat-content">
            <h3>{completedAppointments.length}</h3>
            <p>Completed Visits</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
            <i className="fas fa-user-md"></i>
          </div>
          <div className="stat-content">
            <h3>{new Set(appointments.map(apt => apt.doctor_name)).size}</h3>
            <p>Doctors Consulted</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
            <i className="fas fa-building"></i>
          </div>
          <div className="stat-content">
            <h3>{new Set(appointments.map(apt => apt.department)).size}</h3>
            <p>Departments Visited</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div className="card-body">
          <div className="row">
            <div className="col-md-4">
              <div className="form-group">
                <label>Search</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search doctor, reason, or notes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="col-md-4">
              <div className="form-group">
                <label>Status</label>
                <select
                  className="form-control"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="all">All Status</option>
                  <option value="completed">Completed</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>
            <div className="col-md-4">
              <div className="form-group">
                <label>Date Range</label>
                <select
                  className="form-control"
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                >
                  <option value="all">All Time</option>
                  <option value="last30">Last 30 Days</option>
                  <option value="last90">Last 90 Days</option>
                  <option value="lastyear">Last Year</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Medical History Timeline */}
      <div className="card">
        <div className="card-header">
          <h3>Medical History ({filteredAppointments.length} records)</h3>
          <button onClick={loadMedicalHistory} className="btn btn-primary btn-sm">
            <i className="fas fa-sync-alt"></i>
            Refresh
          </button>
        </div>
        <div className="card-body">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <i className="fas fa-spinner fa-spin fa-2x"></i>
              <p>Loading medical history...</p>
            </div>
          ) : (
            <div className="medical-timeline">
              {filteredAppointments.length > 0 ? (
                filteredAppointments.map(apt => (
                  <div key={apt.id} className="timeline-item" style={{
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    padding: '1.5rem',
                    marginBottom: '1rem',
                    background: 'white',
                    position: 'relative'
                  }}>
                    <div className="timeline-header" style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: '1rem'
                    }}>
                      <div>
                        <h5 style={{ margin: 0, color: '#1f2937' }}>
                          <i className="fas fa-user-md" style={{ marginRight: '0.5rem' }}></i>
                          Dr. {apt.doctor_name}
                        </h5>
                        <p style={{ margin: '0.25rem 0', color: '#6b7280' }}>
                          <i className="fas fa-building" style={{ marginRight: '0.5rem' }}></i>
                          {apt.department}
                        </p>
                      </div>
                      <span className={getStatusBadge(apt.status)}>
                        {apt.status}
                      </span>
                    </div>

                    <div className="timeline-date" style={{
                      display: 'flex',
                      gap: '2rem',
                      marginBottom: '1rem',
                      fontSize: '0.9rem',
                      color: '#4b5563'
                    }}>
                      <div>
                        <i className="fas fa-calendar" style={{ marginRight: '0.5rem' }}></i>
                        {formatDate(apt.appointment_date)}
                      </div>
                      <div>
                        <i className="fas fa-clock" style={{ marginRight: '0.5rem' }}></i>
                        {formatTime(apt.appointment_time)}
                      </div>
                    </div>

                    <div className="timeline-content">
                      <div style={{ marginBottom: '1rem' }}>
                        <strong style={{ color: '#374151' }}>Reason for Visit:</strong>
                        <p style={{ margin: '0.5rem 0', color: '#6b7280' }}>{apt.reason}</p>
                      </div>

                      {apt.notes && (
                        <div style={{ marginBottom: '1rem' }}>
                          <strong style={{ color: '#374151' }}>Doctor's Notes:</strong>
                          <p style={{ 
                            margin: '0.5rem 0', 
                            color: '#6b7280',
                            background: '#f9fafb',
                            padding: '0.75rem',
                            borderRadius: '4px',
                            border: '1px solid #e5e7eb'
                          }}>
                            {apt.notes}
                          </p>
                        </div>
                      )}

                      {apt.status === 'completed' && (
                        <div style={{
                          background: '#f0fdf4',
                          border: '1px solid #bbf7d0',
                          borderRadius: '4px',
                          padding: '0.75rem',
                          marginTop: '1rem'
                        }}>
                          <i className="fas fa-check-circle" style={{ color: '#16a34a', marginRight: '0.5rem' }}></i>
                          <strong style={{ color: '#16a34a' }}>Visit Completed</strong>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div style={{ textAlign: 'center', padding: '3rem' }}>
                  <i className="fas fa-file-medical fa-4x text-muted"></i>
                  <h4 style={{ marginTop: '1rem', color: '#6b7280' }}>No Medical History Found</h4>
                  <p style={{ color: '#9ca3af' }}>
                    {appointments.length === 0 
                      ? "You haven't had any appointments yet."
                      : "No appointments match your current filters."
                    }
                  </p>
                  {appointments.length === 0 && (
                    <a href="/appointments" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                      <i className="fas fa-calendar-plus"></i>
                      Book Your First Appointment
                    </a>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MedicalHistory;
