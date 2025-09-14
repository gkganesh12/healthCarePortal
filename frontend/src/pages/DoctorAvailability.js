import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { doctorAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const DoctorAvailability = () => {
  const { user } = useAuth();
  const [availability, setAvailability] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const daysOfWeek = [
    { key: 'monday', label: 'Monday' },
    { key: 'tuesday', label: 'Tuesday' },
    { key: 'wednesday', label: 'Wednesday' },
    { key: 'thursday', label: 'Thursday' },
    { key: 'friday', label: 'Friday' },
    { key: 'saturday', label: 'Saturday' },
    { key: 'sunday', label: 'Sunday' }
  ];

  useEffect(() => {
    loadAvailability();
  }, []);

  const loadAvailability = async () => {
    try {
      // Mock doctor availability data
      setAvailability({
        monday: { available: true, startTime: '09:00', endTime: '17:00', breakStart: '12:00', breakEnd: '13:00' },
        tuesday: { available: true, startTime: '09:00', endTime: '17:00', breakStart: '12:00', breakEnd: '13:00' },
        wednesday: { available: true, startTime: '09:00', endTime: '17:00', breakStart: '12:00', breakEnd: '13:00' },
        thursday: { available: true, startTime: '09:00', endTime: '17:00', breakStart: '12:00', breakEnd: '13:00' },
        friday: { available: true, startTime: '09:00', endTime: '17:00', breakStart: '12:00', breakEnd: '13:00' },
        saturday: { available: true, startTime: '09:00', endTime: '14:00', breakStart: '', breakEnd: '' },
        sunday: { available: false, startTime: '', endTime: '', breakStart: '', breakEnd: '' }
      });
    } catch (error) {
      console.error('Error loading availability:', error);
      setError('Failed to load availability');
    }
  };

  const handleAvailabilityChange = (day, field, value) => {
    setAvailability(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [field]: value
      }
    }));
  };

  const handleSaveAvailability = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError('');
      setSuccess('');

      // Mock save operation
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSuccess('Availability updated successfully!');
    } catch (error) {
      console.error('Error saving availability:', error);
      setError('Failed to save availability');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>Manage Availability</h2>
            <Link to="/doctor/schedule" className="btn btn-outline-secondary">
              <i className="fas fa-calendar-plus me-2"></i>
              Schedule Appointment
            </Link>
          </div>

          {error && (
            <div className="alert alert-danger" role="alert">
              <i className="fas fa-exclamation-triangle me-2"></i>
              {error}
            </div>
          )}

          {success && (
            <div className="alert alert-success" role="alert">
              <i className="fas fa-check-circle me-2"></i>
              {success}
            </div>
          )}

          <div className="row">
            <div className="col-lg-8">
              <div className="card">
                <div className="card-header">
                  <h5 className="mb-0">
                    <i className="fas fa-clock me-2"></i>
                    Weekly Schedule
                  </h5>
                </div>
                <div className="card-body">
                  <form onSubmit={handleSaveAvailability}>
                    {daysOfWeek.map(day => (
                      <div key={day.key} className="row mb-4 p-3" style={{ 
                        border: '1px solid #e5e7eb', 
                        borderRadius: '8px',
                        backgroundColor: availability[day.key]?.available ? '#f0f9ff' : '#fef2f2'
                      }}>
                        <div className="col-md-2">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              id={`available-${day.key}`}
                              checked={availability[day.key]?.available || false}
                              onChange={(e) => handleAvailabilityChange(day.key, 'available', e.target.checked)}
                            />
                            <label className="form-check-label fw-bold" htmlFor={`available-${day.key}`}>
                              {day.label}
                            </label>
                          </div>
                        </div>

                        {availability[day.key]?.available && (
                          <>
                            <div className="col-md-2">
                              <label className="form-label small">Start Time</label>
                              <input
                                type="time"
                                className="form-control form-control-sm"
                                value={availability[day.key]?.startTime || ''}
                                onChange={(e) => handleAvailabilityChange(day.key, 'startTime', e.target.value)}
                                required
                              />
                            </div>
                            <div className="col-md-2">
                              <label className="form-label small">End Time</label>
                              <input
                                type="time"
                                className="form-control form-control-sm"
                                value={availability[day.key]?.endTime || ''}
                                onChange={(e) => handleAvailabilityChange(day.key, 'endTime', e.target.value)}
                                required
                              />
                            </div>
                            <div className="col-md-2">
                              <label className="form-label small">Break Start</label>
                              <input
                                type="time"
                                className="form-control form-control-sm"
                                value={availability[day.key]?.breakStart || ''}
                                onChange={(e) => handleAvailabilityChange(day.key, 'breakStart', e.target.value)}
                              />
                            </div>
                            <div className="col-md-2">
                              <label className="form-label small">Break End</label>
                              <input
                                type="time"
                                className="form-control form-control-sm"
                                value={availability[day.key]?.breakEnd || ''}
                                onChange={(e) => handleAvailabilityChange(day.key, 'breakEnd', e.target.value)}
                              />
                            </div>
                            <div className="col-md-2 d-flex align-items-end">
                              <small className="text-muted">
                                {availability[day.key]?.startTime && availability[day.key]?.endTime && (
                                  <>
                                    {(() => {
                                      const start = new Date(`2000-01-01T${availability[day.key].startTime}`);
                                      const end = new Date(`2000-01-01T${availability[day.key].endTime}`);
                                      const hours = Math.round((end - start) / (1000 * 60 * 60) * 10) / 10;
                                      return `${hours}h total`;
                                    })()}
                                  </>
                                )}
                              </small>
                            </div>
                          </>
                        )}

                        {!availability[day.key]?.available && (
                          <div className="col-md-10">
                            <small className="text-muted">Not available on this day</small>
                          </div>
                        )}
                      </div>
                    ))}

                    <div className="d-flex gap-2 mt-4">
                      <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={loading}
                      >
                        {loading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                            Saving...
                          </>
                        ) : (
                          <>
                            <i className="fas fa-save me-2"></i>
                            Save Availability
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={loadAvailability}
                      >
                        <i className="fas fa-undo me-2"></i>
                        Reset
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="card">
                <div className="card-header">
                  <h6 className="mb-0">
                    <i className="fas fa-info-circle me-2"></i>
                    Availability Guidelines
                  </h6>
                </div>
                <div className="card-body">
                  <div className="mb-3">
                    <h6 className="text-primary">Setting Your Schedule</h6>
                    <ul className="small text-muted mb-0">
                      <li>Check days you're available to see patients</li>
                      <li>Set start and end times for each day</li>
                      <li>Add break times for lunch or personal time</li>
                      <li>Patients can only book during available hours</li>
                    </ul>
                  </div>

                  <div className="mb-3">
                    <h6 className="text-primary">Best Practices</h6>
                    <ul className="small text-muted mb-0">
                      <li>Leave 15-30 minutes between appointments</li>
                      <li>Block time for documentation</li>
                      <li>Consider emergency slots</li>
                      <li>Update availability for holidays</li>
                    </ul>
                  </div>

                  <div className="alert alert-info">
                    <small>
                      <i className="fas fa-lightbulb me-1"></i>
                      <strong>Tip:</strong> Your availability directly affects when patients can book appointments. Keep it updated!
                    </small>
                  </div>
                </div>
              </div>

              {/* Current Week Summary */}
              <div className="card mt-3">
                <div className="card-header">
                  <h6 className="mb-0">
                    <i className="fas fa-calendar-week me-2"></i>
                    This Week Summary
                  </h6>
                </div>
                <div className="card-body">
                  {daysOfWeek.map(day => (
                    <div key={day.key} className="d-flex justify-content-between align-items-center mb-2">
                      <span className="small fw-bold">{day.label}</span>
                      {availability[day.key]?.available ? (
                        <span className="badge bg-success small">
                          {availability[day.key].startTime} - {availability[day.key].endTime}
                        </span>
                      ) : (
                        <span className="badge bg-secondary small">Unavailable</span>
                      )}
                    </div>
                  ))}
                  
                  <hr />
                  <div className="text-center">
                    <small className="text-muted">
                      Total Available: {Object.values(availability).filter(day => day?.available).length} days
                    </small>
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

export default DoctorAvailability;
