import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
// import { appointmentsAPI } from '../services/api'; // Using mock data

const AdminAppointments = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    try {
      setLoading(true);
      // Mock appointments data for admin view
      const mockAppointments = [
        {
          id: 1,
          patient_name: 'John Smith',
          patient_email: 'john.smith@email.com',
          doctor_name: 'Dr. Sarah Johnson',
          department: 'Cardiology',
          appointment_date: '2024-09-15',
          appointment_time: '10:00 AM',
          status: 'confirmed',
          reason: 'Regular checkup and blood pressure monitoring'
        },
        {
          id: 2,
          patient_name: 'Maria Garcia',
          patient_email: 'maria.garcia@email.com',
          doctor_name: 'Dr. Michael Chen',
          department: 'Dermatology',
          appointment_date: '2024-09-15',
          appointment_time: '2:30 PM',
          status: 'pending_approval',
          reason: 'Skin rash examination - requires doctor approval'
        },
        {
          id: 3,
          patient_name: 'David Wilson',
          patient_email: 'david.wilson@email.com',
          doctor_name: 'Dr. Emily Rodriguez',
          department: 'Orthopedics',
          appointment_date: '2024-09-16',
          appointment_time: '11:15 AM',
          status: 'completed',
          reason: 'Follow-up for knee injury'
        },
        {
          id: 4,
          patient_name: 'Lisa Anderson',
          patient_email: 'lisa.anderson@email.com',
          doctor_name: 'Dr. Sarah Johnson',
          department: 'Cardiology',
          appointment_date: '2024-09-17',
          appointment_time: '9:00 AM',
          status: 'scheduled',
          reason: 'Chest pain evaluation'
        },
        {
          id: 5,
          patient_name: 'Robert Brown',
          patient_email: 'robert.brown@email.com',
          doctor_name: 'Dr. Michael Chen',
          department: 'Dermatology',
          appointment_date: '2024-09-12',
          appointment_time: '3:00 PM',
          status: 'cancelled',
          reason: 'Mole examination - patient cancelled'
        }
      ];
      setAppointments(mockAppointments);
      setError('');
    } catch (error) {
      console.error('Error loading appointments:', error);
      setError('Failed to load appointments');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (appointmentId, newStatus) => {
    try {
      // Mock successful status update
      setAppointments(appointments.map(apt => 
        apt.id === appointmentId ? { ...apt, status: newStatus } : apt
      ));
      setError('');
    } catch (error) {
      console.error('Error updating appointment status:', error);
      setError('Failed to update appointment status');
    }
  };

  const handleDeleteAppointment = async (appointmentId) => {
    if (!window.confirm('Are you sure you want to cancel this appointment?')) return;

    try {
      // Mock successful cancellation
      setAppointments(appointments.map(apt => 
        apt.id === appointmentId ? { ...apt, status: 'cancelled' } : apt
      ));
      setError('');
    } catch (error) {
      console.error('Error cancelling appointment:', error);
      setError('Failed to cancel appointment');
    }
  };

  const getFilteredAppointments = () => {
    return appointments.filter(apt => {
      const matchesSearch = apt.patient_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           apt.doctor_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           apt.department?.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || apt.status === statusFilter;
      
      let matchesDate = true;
      if (dateFilter !== 'all') {
        const aptDate = new Date(apt.appointment_date);
        const today = new Date();
        
        switch (dateFilter) {
          case 'today':
            matchesDate = aptDate.toDateString() === today.toDateString();
            break;
          case 'upcoming':
            matchesDate = aptDate >= today;
            break;
          case 'past':
            matchesDate = aptDate < today;
            break;
          default:
            matchesDate = true;
        }
      }
      
      return matchesSearch && matchesStatus && matchesDate;
    });
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'pending_approval': return 'badge-warning';
      case 'scheduled': return 'badge-info';
      case 'confirmed': return 'badge-primary';
      case 'completed': return 'badge-success';
      case 'cancelled': return 'badge-danger';
      default: return 'badge-secondary';
    }
  };

  if (!user || (user.role !== 'admin' && user.role !== 'doctor')) {
    return (
      <div className="container" style={{ padding: '2rem 0' }}>
        <div className="alert alert-danger">
          <i className="fas fa-exclamation-triangle"></i>
          Access denied. Admin or Doctor privileges required.
        </div>
      </div>
    );
  }

  const filteredAppointments = getFilteredAppointments();

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <div className="page-header">
        <h1>
          <i className="fas fa-calendar-alt"></i>
          Appointment Management
        </h1>
        <button onClick={loadAppointments} className="btn btn-primary">
          <i className="fas fa-sync-alt"></i>
          Refresh
        </button>
      </div>

      {error && (
        <div className="alert alert-danger">
          <i className="fas fa-exclamation-triangle"></i>
          {error}
        </div>
      )}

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
                  placeholder="Search patient, doctor, or department..."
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
                  <option value="pending_approval">Pending Approval</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>
            <div className="col-md-4">
              <div className="form-group">
                <label>Date Filter</label>
                <select
                  className="form-control"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                >
                  <option value="all">All Dates</option>
                  <option value="today">Today</option>
                  <option value="upcoming">Upcoming</option>
                  <option value="past">Past</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Appointments Table */}
      <div className="card">
        <div className="card-header">
          <h3>Appointments ({filteredAppointments.length})</h3>
        </div>
        <div className="card-body">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <i className="fas fa-spinner fa-spin fa-2x"></i>
              <p>Loading appointments...</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Doctor</th>
                    <th>Department</th>
                    <th>Date & Time</th>
                    <th>Status</th>
                    <th>Reason</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAppointments.map(apt => (
                    <tr key={apt.id}>
                      <td>
                        <div>
                          <strong>{apt.patient_name}</strong>
                          <br />
                          <small className="text-muted">{apt.patient_email}</small>
                        </div>
                      </td>
                      <td>{apt.doctor_name}</td>
                      <td>{apt.department}</td>
                      <td>
                        <div>
                          <strong>{new Date(apt.appointment_date).toLocaleDateString()}</strong>
                          <br />
                          <small>{apt.appointment_time}</small>
                        </div>
                      </td>
                      <td>
                        <span className={`badge ${getStatusBadgeClass(apt.status)}`}>
                          {apt.status}
                        </span>
                      </td>
                      <td>
                        <div style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {apt.reason}
                        </div>
                      </td>
                      <td>
                        <div className="btn-group" role="group">
                          {apt.status !== 'completed' && apt.status !== 'cancelled' && (
                            <>
                              <button
                                onClick={() => handleStatusUpdate(apt.id, 'confirmed')}
                                className="btn btn-sm btn-info"
                                disabled={apt.status === 'confirmed'}
                                title="Confirm"
                              >
                                <i className="fas fa-check"></i>
                              </button>
                              <button
                                onClick={() => handleStatusUpdate(apt.id, 'completed')}
                                className="btn btn-sm btn-success"
                                title="Complete"
                              >
                                <i className="fas fa-check-double"></i>
                              </button>
                            </>
                          )}
                          {apt.status !== 'cancelled' && (
                            <button
                              onClick={() => handleDeleteAppointment(apt.id)}
                              className="btn btn-sm btn-danger"
                              title="Cancel"
                            >
                              <i className="fas fa-times"></i>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              
              {filteredAppointments.length === 0 && !loading && (
                <div style={{ textAlign: 'center', padding: '2rem' }}>
                  <i className="fas fa-calendar-times fa-3x text-muted"></i>
                  <p className="text-muted">No appointments found matching your criteria.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminAppointments;
