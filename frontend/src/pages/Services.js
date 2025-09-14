import React, { useState, useEffect } from 'react';
import { appointmentsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Services = () => {
  const { isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState('services');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // Booking form state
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
    notes: '',
    medical_report: null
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
      const response = await appointmentsAPI.getMyAppointments();
      setAppointments(response.data);
    } catch (error) {
      console.error('Error loading appointments:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    
    if (name === 'medical_report') {
      setFormData(prev => ({
        ...prev,
        medical_report: files[0] || null
      }));
    } else {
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
        notes: '',
        medical_report: null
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

              <div className="form-group">
                <label className="form-label">
                  <i className="fas fa-file-medical"></i>
                  Upload Medical Report (Optional)
                </label>
                <div className="file-upload-container">
                  <input
                    type="file"
                    name="medical_report"
                    onChange={handleChange}
                    className="form-control file-input"
                    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                    id="medical-report-upload"
                  />
                  <label htmlFor="medical-report-upload" className="file-upload-label">
                    <i className="fas fa-cloud-upload-alt"></i>
                    {formData.medical_report ? formData.medical_report.name : 'Choose file or drag here'}
                  </label>
                  <div className="file-upload-info">
                    <small>Supported formats: PDF, JPG, PNG, DOC, DOCX (Max 10MB)</small>
                  </div>
                  {formData.medical_report && (
                    <div className="uploaded-file-info">
                      <i className="fas fa-file-alt"></i>
                      <span>{formData.medical_report.name}</span>
                      <button 
                        type="button" 
                        className="remove-file-btn"
                        onClick={() => setFormData(prev => ({ ...prev, medical_report: null }))}
                      >
                        <i className="fas fa-times"></i>
                      </button>
                    </div>
                  )}
                </div>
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
