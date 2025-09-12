import React, { useState, useEffect } from 'react';
import { appointmentsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Appointments = () => {
  const { user, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState('book');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // Booking form state
  const [departments, setDepartments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [formData, setFormData] = useState({
    doctor_name: '',
    department: '',
    appointment_date: '',
    appointment_time: '',
    reason: '',
    notes: ''
  });

  // Appointments list state
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    if (isAuthenticated) {
      loadDepartments();
      loadMyAppointments();
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (selectedDepartment) {
      loadDoctorsByDepartment(selectedDepartment);
    }
  }, [selectedDepartment]);

  const loadDepartments = async () => {
    try {
      const response = await appointmentsAPI.getDepartments();
      setDepartments(response.data);
    } catch (error) {
      console.error('Error loading departments:', error);
    }
  };

  const loadDoctorsByDepartment = async (department) => {
    try {
      const response = await appointmentsAPI.getDoctorsByDepartment(department);
      setDoctors(response.data);
    } catch (error) {
      console.error('Error loading doctors:', error);
    }
  };

  const loadMyAppointments = async () => {
    try {
      const response = await appointmentsAPI.getMyAppointments();
      setAppointments(response.data);
    } catch (error) {
      console.error('Error loading appointments:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (name === 'department') {
      setSelectedDepartment(value);
      setFormData(prev => ({
        ...prev,
        doctor_name: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await appointmentsAPI.bookAppointment(formData);
      setSuccess('Appointment booked successfully!');
      setFormData({
        doctor_name: '',
        department: '',
        appointment_date: '',
        appointment_time: '',
        reason: '',
        notes: ''
      });
      setSelectedDepartment('');
      loadMyAppointments();
    } catch (error) {
      setError(error.response?.data?.error || error.response?.data?.errors?.[0]?.msg || 'Failed to book appointment');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelAppointment = async (appointmentId) => {
    if (!window.confirm('Are you sure you want to cancel this appointment?')) {
      return;
    }

    try {
      await appointmentsAPI.cancelAppointment(appointmentId);
      setSuccess('Appointment cancelled successfully');
      loadMyAppointments();
    } catch (error) {
      setError('Failed to cancel appointment');
    }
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
      confirmed: 'badge-success',
      completed: 'badge-info',
      cancelled: 'badge-danger'
    };
    return `badge ${statusClasses[status] || 'badge-secondary'}`;
  };

  if (!isAuthenticated) {
    return (
      <div className="container">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-icon">
              <i className="fas fa-calendar-plus"></i>
            </div>
            <h2>Appointments</h2>
            <p>Please log in to book and manage your appointments</p>
          </div>
          <div className="auth-actions">
            <a href="/login" className="btn btn-primary">Login</a>
            <a href="/register" className="btn btn-outline">Register</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>
          <i className="fas fa-calendar-plus"></i>
          Appointments
        </h1>
        <p>Book and manage your medical appointments</p>
      </div>

      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'book' ? 'active' : ''}`}
          onClick={() => setActiveTab('book')}
        >
          <i className="fas fa-plus"></i>
          Book Appointment
        </button>
        <button 
          className={`tab ${activeTab === 'my-appointments' ? 'active' : ''}`}
          onClick={() => setActiveTab('my-appointments')}
        >
          <i className="fas fa-list"></i>
          My Appointments
        </button>
      </div>

      {error && (
        <div className="alert alert-error">
          <i className="fas fa-exclamation-circle"></i>
          {error}
        </div>
      )}

      {success && (
        <div className="alert alert-success">
          <i className="fas fa-check-circle"></i>
          {success}
        </div>
      )}

      {activeTab === 'book' && (
        <div className="card">
          <div className="card-header">
            <h3>
              <i className="fas fa-calendar-plus"></i>
              Book New Appointment
            </h3>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">
                    <i className="fas fa-building"></i>
                    Department
                  </label>
                  <select
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    className="form-control"
                    required
                  >
                    <option value="">Select Department</option>
                    {departments.map(dept => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    <i className="fas fa-user-md"></i>
                    Doctor
                  </label>
                  <select
                    name="doctor_name"
                    value={formData.doctor_name}
                    onChange={handleChange}
                    className="form-control"
                    required
                    disabled={!selectedDepartment}
                  >
                    <option value="">Select Doctor</option>
                    {doctors.map(doctor => (
                      <option key={doctor.id} value={doctor.name}>
                        {doctor.name} - {doctor.specialization}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">
                    <i className="fas fa-calendar"></i>
                    Appointment Date
                  </label>
                  <input
                    type="date"
                    name="appointment_date"
                    value={formData.appointment_date}
                    onChange={handleChange}
                    className="form-control"
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    <i className="fas fa-clock"></i>
                    Appointment Time
                  </label>
                  <input
                    type="time"
                    name="appointment_time"
                    value={formData.appointment_time}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <i className="fas fa-notes-medical"></i>
                  Reason for Visit
                </label>
                <textarea
                  name="reason"
                  value={formData.reason}
                  onChange={handleChange}
                  className="form-control"
                  rows="3"
                  placeholder="Please describe your symptoms or reason for the appointment..."
                  required
                ></textarea>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <i className="fas fa-sticky-note"></i>
                  Additional Notes (Optional)
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  className="form-control"
                  rows="2"
                  placeholder="Any additional information you'd like to share..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    Booking...
                  </>
                ) : (
                  <>
                    <i className="fas fa-calendar-plus"></i>
                    Book Appointment
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {activeTab === 'my-appointments' && (
        <div className="card">
          <div className="card-header">
            <h3>
              <i className="fas fa-list"></i>
              My Appointments
            </h3>
          </div>
          <div className="card-body">
            {appointments.length === 0 ? (
              <div className="empty-state">
                <i className="fas fa-calendar-times"></i>
                <h4>No Appointments</h4>
                <p>You haven't booked any appointments yet.</p>
                <button 
                  className="btn btn-primary"
                  onClick={() => setActiveTab('book')}
                >
                  Book Your First Appointment
                </button>
              </div>
            ) : (
              <div className="appointments-grid">
                {appointments.map(appointment => (
                  <div key={appointment.id} className="appointment-card">
                    <div className="appointment-header">
                      <div className="appointment-info">
                        <h4>{appointment.doctor_name}</h4>
                        <p className="department">{appointment.department}</p>
                      </div>
                      <span className={getStatusBadge(appointment.status)}>
                        {appointment.status}
                      </span>
                    </div>
                    
                    <div className="appointment-details">
                      <div className="detail">
                        <i className="fas fa-calendar"></i>
                        <span>{formatDate(appointment.appointment_date)}</span>
                      </div>
                      <div className="detail">
                        <i className="fas fa-clock"></i>
                        <span>{formatTime(appointment.appointment_time)}</span>
                      </div>
                    </div>

                    <div className="appointment-reason">
                      <strong>Reason:</strong>
                      <p>{appointment.reason}</p>
                    </div>

                    {appointment.notes && (
                      <div className="appointment-notes">
                        <strong>Notes:</strong>
                        <p>{appointment.notes}</p>
                      </div>
                    )}

                    {appointment.status === 'scheduled' && (
                      <div className="appointment-actions">
                        <button 
                          className="btn btn-danger btn-sm"
                          onClick={() => handleCancelAppointment(appointment.id)}
                        >
                          <i className="fas fa-times"></i>
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Appointments;
