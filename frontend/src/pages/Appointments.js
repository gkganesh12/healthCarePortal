import React, { useState, useEffect } from 'react';
import { appointmentsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Appointments = () => {
  const { user, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState('book');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  

  const [departments, setDepartments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [availableSlots, setAvailableSlots] = useState([]);
  const [formData, setFormData] = useState({
    doctor_name: '',
    department: '',
    appointment_date: '',
    appointment_time: '',
    reason: '',
    notes: ''
  });


  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    if (isAuthenticated) {
      loadDepartments();
      loadMyAppointments();
    }
  }, [isAuthenticated]);

  useEffect(() => {
    loadMyAppointments();
  }, []);

  useEffect(() => {
    if (selectedDepartment) {
      loadDoctorsByDepartment(selectedDepartment);
    }
  }, [selectedDepartment]);

  useEffect(() => {
    if (selectedDoctor && formData.appointment_date) {
      loadAvailableSlots(selectedDoctor, formData.appointment_date);
    }
  }, [selectedDoctor, formData.appointment_date]);

  const loadDepartments = async () => {
    try {
      // Mock departments data
      const mockDepartments = ['Cardiology', 'Dermatology', 'Orthopedics', 'Pediatrics', 'General Medicine'];
      setDepartments(mockDepartments);
    } catch (error) {
      console.error('Error loading departments:', error);
    }
  };

  const loadDoctorsByDepartment = async (department) => {
    try {
      // Mock doctors data by department
      const mockDoctors = {
        'Cardiology': [
          { id: 1, name: 'Dr. Sarah Johnson', specialization: 'Cardiology' },
          { id: 2, name: 'Dr. Michael Chen', specialization: 'Interventional Cardiology' }
        ],
        'Dermatology': [
          { id: 3, name: 'Dr. Emily Rodriguez', specialization: 'Dermatology' },
          { id: 4, name: 'Dr. David Wilson', specialization: 'Cosmetic Dermatology' }
        ],
        'Orthopedics': [
          { id: 5, name: 'Dr. Lisa Anderson', specialization: 'Orthopedic Surgery' },
          { id: 6, name: 'Dr. Robert Brown', specialization: 'Sports Medicine' }
        ],
        'Pediatrics': [
          { id: 7, name: 'Dr. Jennifer Davis', specialization: 'Pediatrics' }
        ],
        'General Medicine': [
          { id: 8, name: 'Dr. Thomas Miller', specialization: 'Internal Medicine' }
        ]
      };
      setDoctors(mockDoctors[department] || []);
    } catch (error) {
      console.error('Error loading doctors:', error);
    }
  };

  const loadAvailableSlots = (doctorId, date) => {
    // Mock time slots with realistic availability patterns
    const allSlots = [
      { time: '09:00', available: true },
      { time: '09:30', available: true },
      { time: '10:00', available: false }, // Booked
      { time: '10:30', available: false }, // Booked
      { time: '11:00', available: true },
      { time: '11:30', available: true },
      { time: '12:00', available: false }, // Lunch break
      { time: '12:30', available: false }, // Lunch break
      { time: '13:00', available: false }, // Lunch break
      { time: '13:30', available: false }, // Lunch break
      { time: '14:00', available: true },
      { time: '14:30', available: false }, // Booked
      { time: '15:00', available: true },
      { time: '15:30', available: true },
      { time: '16:00', available: true },
      { time: '16:30', available: false } // Booked
    ];
    
    setAvailableSlots(allSlots);
  };

  const loadMyAppointments = async () => {
    try {
      // Mock patient appointments data
      const mockAppointments = [
        {
          id: 1,
          doctor_name: 'Dr. Sarah Johnson',
          department: 'Cardiology',
          appointment_date: '2024-09-20',
          appointment_time: '10:00',
          status: 'confirmed',
          reason: 'Regular checkup and blood pressure monitoring',
          notes: 'Please bring previous test results'
        },
        {
          id: 2,
          doctor_name: 'Dr. Emily Rodriguez',
          department: 'Dermatology',
          appointment_date: '2024-09-25',
          appointment_time: '14:30',
          status: 'scheduled',
          reason: 'Skin rash examination',
          notes: ''
        }
      ];
      setAppointments(mockAppointments);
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
      setSelectedDoctor('');
      setAvailableSlots([]);
      setFormData(prev => ({
        ...prev,
        doctor_name: '',
        appointment_time: ''
      }));
    }
    
    if (name === 'doctor_name') {
      const doctor = doctors.find(d => d.name === value);
      const doctorId = doctor ? doctor.id : '';
      setSelectedDoctor(doctorId);
      setAvailableSlots([]);
      setFormData(prev => ({
        ...prev,
        appointment_time: ''
      }));
      
      // Load slots immediately if date is already selected
      if (doctorId && formData.appointment_date) {
        loadAvailableSlots(doctorId, formData.appointment_date);
      }
    }
    
    if (name === 'appointment_date') {
      setAvailableSlots([]);
      setFormData(prev => ({
        ...prev,
        appointment_time: ''
      }));
      
      // Load slots immediately if doctor is already selected
      if (selectedDoctor && value) {
        loadAvailableSlots(selectedDoctor, value);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate that a time slot is selected
    if (!formData.appointment_time) {
      setError('Please select an available time slot');
      return;
    }
    
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      // Mock successful booking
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
      setSelectedDoctor('');
      setAvailableSlots([]);
      loadMyAppointments();
    } catch (error) {
      setError('Failed to book appointment');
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
                    Available Time Slots
                  </label>
                  
                  <div className="time-slots-selection">
                    {!formData.appointment_date ? (
                      <div className="time-slots-placeholder">
                        <i className="fas fa-calendar-alt"></i>
                        <h4>Select a Date First</h4>
                        <p>Please select an appointment date to view available time slots</p>
                      </div>
                    ) : !selectedDoctor ? (
                      <div className="time-slots-placeholder">
                        <i className="fas fa-user-md"></i>
                        <h4>Select a Doctor First</h4>
                        <p>Please select a doctor to view available time slots</p>
                      </div>
                    ) : availableSlots.length === 0 ? (
                      <div className="time-slots-placeholder">
                        <i className="fas fa-spinner fa-spin"></i>
                        <h4>Loading Time Slots...</h4>
                        <p>Please wait while we load available appointments</p>
                      </div>
                    ) : (
                      <div className="time-slots-grid">
                        {availableSlots.map(slot => (
                          <button
                            key={slot.time}
                            type="button"
                            className={`time-slot-card ${
                              slot.available ? 'available' : 'unavailable'
                            } ${
                              formData.appointment_time === slot.time ? 'selected' : ''
                            }`}
                            onClick={() => {
                              if (slot.available) {
                                setFormData(prev => ({
                                  ...prev,
                                  appointment_time: slot.time
                                }));
                              }
                            }}
                            disabled={!slot.available}
                          >
                            <div className="slot-time">
                              {slot.time}
                            </div>
                            <div className="slot-status">
                              {slot.available ? (
                                <>
                                  <i className="fas fa-check-circle"></i>
                                  Available
                                </>
                              ) : (
                                <>
                                  <i className="fas fa-times-circle"></i>
                                  Booked
                                </>
                              )}
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                    
                    {/* Selected time confirmation */}
                    {formData.appointment_time && (
                      <div className="selected-time-confirmation">
                        <i className="fas fa-clock"></i>
                        <strong>Selected Time: {formData.appointment_time}</strong>
                        <span className="confirmation-badge">✅ Confirmed</span>
                      </div>
                    )}
                  </div>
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
