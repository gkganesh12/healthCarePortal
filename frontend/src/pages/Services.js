import React, { useState, useEffect } from 'react';
import { appointmentsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Services = () => {
  const { user, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState('services');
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
    if (isAuthenticated && activeTab !== 'services') {
      loadDepartments();
      if (activeTab === 'my-appointments') {
        loadMyAppointments();
      }
    }
  }, [isAuthenticated, activeTab]);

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
      if (activeTab === 'my-appointments') {
        loadMyAppointments();
      }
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
  const services = [
    {
      id: 1,
      title: "Primary Care",
      description: "Comprehensive healthcare for individuals and families, including preventive care, routine check-ups, and treatment of common illnesses.",
      icon: "fas fa-user-md",
      features: ["Annual Physical Exams", "Vaccinations", "Health Screenings", "Chronic Disease Management"]
    },
    {
      id: 2,
      title: "Cardiology",
      description: "Specialized care for heart and cardiovascular conditions with state-of-the-art diagnostic and treatment options.",
      icon: "fas fa-heartbeat",
      features: ["ECG & Stress Testing", "Cardiac Catheterization", "Heart Disease Treatment", "Preventive Cardiology"]
    },
    {
      id: 3,
      title: "Neurology",
      description: "Expert diagnosis and treatment of disorders affecting the brain, spinal cord, and nervous system.",
      icon: "fas fa-brain",
      features: ["Neurological Exams", "EEG Testing", "Stroke Care", "Epilepsy Treatment"]
    },
    {
      id: 4,
      title: "Pediatrics",
      description: "Comprehensive medical care for infants, children, and adolescents in a child-friendly environment.",
      icon: "fas fa-baby",
      features: ["Well-Child Visits", "Immunizations", "Growth Monitoring", "Developmental Assessments"]
    },
    {
      id: 5,
      title: "Orthopedics",
      description: "Specialized treatment for bone, joint, and musculoskeletal conditions with advanced surgical options.",
      icon: "fas fa-bone",
      features: ["Joint Replacement", "Sports Medicine", "Fracture Care", "Physical Therapy"]
    },
    {
      id: 6,
      title: "Dermatology",
      description: "Complete skin care services including medical, surgical, and cosmetic dermatology treatments.",
      icon: "fas fa-hand-paper",
      features: ["Skin Cancer Screening", "Acne Treatment", "Cosmetic Procedures", "Dermatologic Surgery"]
    }
  ];

  return (
    <div className="container">
      <div className="page-header">
        <h1>
          <i className="fas fa-hospital"></i>
          Our Services & Appointments
        </h1>
        <p>Comprehensive healthcare services and appointment booking</p>
      </div>

      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'services' ? 'active' : ''}`}
          onClick={() => setActiveTab('services')}
        >
          <i className="fas fa-hospital"></i>
          Our Services
        </button>
        {isAuthenticated && (
          <>
            <button 
              className={`tab ${activeTab === 'book' ? 'active' : ''}`}
              onClick={() => setActiveTab('book')}
            >
              <i className="fas fa-calendar-plus"></i>
              Book Appointment
            </button>
            <button 
              className={`tab ${activeTab === 'my-appointments' ? 'active' : ''}`}
              onClick={() => setActiveTab('my-appointments')}
            >
              <i className="fas fa-list"></i>
              My Appointments
            </button>
          </>
        )}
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

      {activeTab === 'services' && (
        <>
          <div className="services-grid">
            {services.map(service => (
              <div key={service.id} className="service-card">
                <div className="service-header">
                  <div className="service-icon">
                    <i className={service.icon}></i>
                  </div>
                  <h3>{service.title}</h3>
                </div>
                
                <div className="service-body">
                  <p className="service-description">{service.description}</p>
                  
                  <div className="service-features">
                    <h4>Key Services:</h4>
                    <ul>
                      {service.features.map((feature, index) => (
                        <li key={index}>
                          <i className="fas fa-check"></i>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="service-footer">
                  {isAuthenticated ? (
                    <button 
                      className="btn btn-primary"
                      onClick={() => setActiveTab('book')}
                    >
                      <i className="fas fa-calendar-plus"></i>
                      Book Appointment
                    </button>
                  ) : (
                    <a href="/login" className="btn btn-primary">
                      <i className="fas fa-sign-in-alt"></i>
                      Login to Book
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="cta-section">
            <div className="cta-content">
              <h2>Need Medical Assistance?</h2>
              <p>Our experienced healthcare professionals are here to provide you with the best possible care.</p>
              <div className="cta-actions">
                {isAuthenticated ? (
                  <button 
                    className="btn btn-primary btn-lg"
                    onClick={() => setActiveTab('book')}
                  >
                    <i className="fas fa-calendar-check"></i>
                    Schedule Appointment
                  </button>
                ) : (
                  <a href="/login" className="btn btn-primary btn-lg">
                    <i className="fas fa-calendar-check"></i>
                    Login to Schedule
                  </a>
                )}
                <a href="/contact" className="btn btn-outline btn-lg">
                  <i className="fas fa-phone"></i>
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === 'book' && isAuthenticated && (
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

      {activeTab === 'my-appointments' && isAuthenticated && (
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

export default Services;
