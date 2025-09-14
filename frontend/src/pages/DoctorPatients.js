import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { doctorAPI } from '../services/api';

const DoctorPatients = () => {
  const { user } = useAuth();
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [patientAppointments, setPatientAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      setLoading(true);
      // Mock patients data for doctor
      setPatients([
        {
          id: 1,
          name: 'John Smith',
          email: 'john@example.com',
          appointment_count: 8,
          last_appointment: new Date().toISOString(),
          first_appointment: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 2,
          name: 'Sarah Johnson',
          email: 'sarah@example.com',
          appointment_count: 12,
          last_appointment: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
          first_appointment: new Date(Date.now() - 2 * 365 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 3,
          name: 'Mike Davis',
          email: 'mike@example.com',
          appointment_count: 5,
          last_appointment: new Date(Date.now() - 86400000).toISOString(),
          first_appointment: new Date(Date.now() - 180 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 4,
          name: 'Emily Wilson',
          email: 'emily@example.com',
          appointment_count: 3,
          last_appointment: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
          first_appointment: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 5,
          name: 'Robert Brown',
          email: 'robert@example.com',
          appointment_count: 15,
          last_appointment: new Date(Date.now() - 172800000).toISOString(),
          first_appointment: new Date(Date.now() - 3 * 365 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 6,
          name: 'Lisa Anderson',
          email: 'lisa@example.com',
          appointment_count: 6,
          last_appointment: new Date().toISOString(),
          first_appointment: new Date(Date.now() - 200 * 24 * 60 * 60 * 1000).toISOString()
        }
      ]);
    } catch (error) {
      console.error('Error loading patients:', error);
      setError('Failed to load patients');
    } finally {
      setLoading(false);
    }
  };

  const loadPatientAppointments = async (patientId) => {
    try {
      // Mock patient appointment history based on selected patient
      const mockAppointments = {
        1: [ // John Smith
          {
            id: 1,
            appointment_date: new Date().toISOString().split('T')[0],
            appointment_time: '10:00',
            status: 'confirmed',
            reason: 'Regular checkup and blood pressure monitoring',
            notes: 'Patient reports feeling well. BP: 120/80',
            prescriptions: [
              { medication: 'Lisinopril 10mg', dosage: '1 tablet daily', duration: '30 days' },
              { medication: 'Aspirin 81mg', dosage: '1 tablet daily', duration: '30 days' }
            ],
            vitals: { bp: '120/80', pulse: '72', temp: '98.6°F', weight: '175 lbs' },
            diagnosis: 'Hypertension - controlled'
          },
          {
            id: 2,
            appointment_date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            appointment_time: '14:30',
            status: 'completed',
            reason: 'Follow-up for hypertension',
            notes: 'BP improved. Continue current medication.',
            prescriptions: [
              { medication: 'Lisinopril 10mg', dosage: '1 tablet daily', duration: '30 days' }
            ],
            vitals: { bp: '125/82', pulse: '75', temp: '98.4°F', weight: '173 lbs' },
            diagnosis: 'Hypertension - improving'
          },
          {
            id: 3,
            appointment_date: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            appointment_time: '09:00',
            status: 'completed',
            reason: 'Initial hypertension consultation',
            notes: 'New diagnosis of hypertension. Started on medication.',
            prescriptions: [
              { medication: 'Lisinopril 5mg', dosage: '1 tablet daily', duration: '30 days' }
            ],
            vitals: { bp: '145/92', pulse: '78', temp: '98.2°F', weight: '177 lbs' },
            diagnosis: 'Hypertension - newly diagnosed'
          }
        ],
        2: [ // Sarah Johnson
          {
            id: 3,
            appointment_date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            appointment_time: '11:00',
            status: 'completed',
            reason: 'Diabetes management consultation',
            notes: 'HbA1c levels stable. Diet plan working well.',
            prescriptions: [
              { medication: 'Metformin 500mg', dosage: '2 tablets twice daily', duration: '90 days' },
              { medication: 'Glipizide 5mg', dosage: '1 tablet before breakfast', duration: '90 days' }
            ],
            vitals: { bp: '130/85', pulse: '68', temp: '98.1°F', weight: '165 lbs', glucose: '125 mg/dL' },
            diagnosis: 'Type 2 Diabetes - well controlled'
          },
          {
            id: 4,
            appointment_date: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            appointment_time: '15:30',
            status: 'completed',
            reason: 'Quarterly diabetes check',
            notes: 'Blood sugar levels within target range.',
            prescriptions: [
              { medication: 'Metformin 500mg', dosage: '2 tablets twice daily', duration: '90 days' }
            ],
            vitals: { bp: '128/82', pulse: '70', temp: '98.3°F', weight: '168 lbs', glucose: '135 mg/dL' },
            diagnosis: 'Type 2 Diabetes - stable'
          }
        ],
        3: [ // Mike Davis
          {
            id: 5,
            appointment_date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
            appointment_time: '09:15',
            status: 'completed',
            reason: 'Chest pain evaluation and ECG',
            notes: 'ECG normal. Recommended stress test. Follow-up in 2 weeks.',
            prescriptions: [
              { medication: 'Nitroglycerin 0.4mg', dosage: 'As needed for chest pain', duration: '30 days' },
              { medication: 'Atorvastatin 20mg', dosage: '1 tablet at bedtime', duration: '90 days' }
            ],
            vitals: { bp: '135/88', pulse: '82', temp: '98.5°F', weight: '190 lbs' },
            diagnosis: 'Chest pain - rule out cardiac cause'
          },
          {
            id: 6,
            appointment_date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            appointment_time: '14:00',
            status: 'completed',
            reason: 'Follow-up for chest pain and stress test results',
            notes: 'Stress test results normal. No cardiac abnormalities detected. Chest pain likely muscular.',
            prescriptions: [
              { medication: 'Ibuprofen 400mg', dosage: '1 tablet every 6 hours as needed', duration: '14 days' }
            ],
            vitals: { bp: '128/82', pulse: '75', temp: '98.2°F', weight: '188 lbs' },
            diagnosis: 'Musculoskeletal chest pain'
          }
        ],
        4: [ // Emily Wilson
          {
            id: 7,
            appointment_date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            appointment_time: '11:30',
            status: 'completed',
            reason: 'Annual physical examination',
            notes: 'Overall health excellent. All screening tests normal. Continue current lifestyle.',
            prescriptions: [
              { medication: 'Multivitamin', dosage: '1 tablet daily', duration: '365 days' }
            ],
            vitals: { bp: '115/75', pulse: '65', temp: '98.1°F', weight: '135 lbs', cholesterol: '180 mg/dL' },
            diagnosis: 'Routine physical - healthy'
          },
          {
            id: 8,
            appointment_date: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            appointment_time: '10:15',
            status: 'completed',
            reason: 'Migraine consultation',
            notes: 'Frequent migraines affecting work. Started preventive medication.',
            prescriptions: [
              { medication: 'Sumatriptan 50mg', dosage: '1 tablet at onset of migraine', duration: '30 days' },
              { medication: 'Propranolol 40mg', dosage: '1 tablet twice daily', duration: '90 days' }
            ],
            vitals: { bp: '118/78', pulse: '68', temp: '98.0°F', weight: '137 lbs' },
            diagnosis: 'Migraine headaches'
          }
        ],
        5: [ // Robert Brown
          {
            id: 9,
            appointment_date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            appointment_time: '08:30',
            status: 'completed',
            reason: 'Arthritis management and joint pain',
            notes: 'Rheumatoid arthritis stable on current treatment. Joint mobility improved.',
            prescriptions: [
              { medication: 'Methotrexate 15mg', dosage: '1 tablet weekly', duration: '90 days' },
              { medication: 'Folic acid 5mg', dosage: '1 tablet weekly', duration: '90 days' },
              { medication: 'Prednisone 5mg', dosage: '1 tablet daily', duration: '30 days' }
            ],
            vitals: { bp: '140/90', pulse: '70', temp: '98.3°F', weight: '180 lbs', ESR: '25 mm/hr' },
            diagnosis: 'Rheumatoid arthritis - stable'
          },
          {
            id: 10,
            appointment_date: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            appointment_time: '13:45',
            status: 'completed',
            reason: 'Quarterly rheumatology follow-up',
            notes: 'Disease activity markers elevated. Adjusted medication dosage.',
            prescriptions: [
              { medication: 'Methotrexate 12.5mg', dosage: '1 tablet weekly', duration: '90 days' },
              { medication: 'Folic acid 5mg', dosage: '1 tablet weekly', duration: '90 days' }
            ],
            vitals: { bp: '138/88', pulse: '72', temp: '98.4°F', weight: '182 lbs', ESR: '35 mm/hr' },
            diagnosis: 'Rheumatoid arthritis - active'
          }
        ],
        6: [ // Lisa Anderson
          {
            id: 11,
            appointment_date: new Date().toISOString().split('T')[0],
            appointment_time: '16:00',
            status: 'confirmed',
            reason: 'Pregnancy consultation - 20 weeks',
            notes: 'Pregnancy progressing normally. Ultrasound shows healthy development.',
            prescriptions: [
              { medication: 'Prenatal vitamins', dosage: '1 tablet daily', duration: '120 days' },
              { medication: 'Iron supplement 65mg', dosage: '1 tablet daily', duration: '90 days' }
            ],
            vitals: { bp: '110/70', pulse: '80', temp: '98.0°F', weight: '145 lbs', fundal_height: '20 cm' },
            diagnosis: 'Pregnancy - 20 weeks gestation'
          },
          {
            id: 12,
            appointment_date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            appointment_time: '14:30',
            status: 'completed',
            reason: 'Pregnancy consultation - 16 weeks',
            notes: 'All prenatal tests normal. Baby development on track.',
            prescriptions: [
              { medication: 'Prenatal vitamins', dosage: '1 tablet daily', duration: '120 days' }
            ],
            vitals: { bp: '108/68', pulse: '78', temp: '98.1°F', weight: '142 lbs', fundal_height: '16 cm' },
            diagnosis: 'Pregnancy - 16 weeks gestation'
          },
          {
            id: 13,
            appointment_date: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            appointment_time: '10:00',
            status: 'completed',
            reason: 'First prenatal visit',
            notes: 'Confirmed pregnancy. Discussed prenatal care plan and lifestyle modifications.',
            prescriptions: [
              { medication: 'Prenatal vitamins', dosage: '1 tablet daily', duration: '270 days' },
              { medication: 'Folic acid 400mcg', dosage: '1 tablet daily', duration: '90 days' }
            ],
            vitals: { bp: '105/65', pulse: '75', temp: '98.2°F', weight: '138 lbs' },
            diagnosis: 'Pregnancy - 8 weeks gestation'
          }
        ]
      };
      
      setPatientAppointments(mockAppointments[patientId] || []);
    } catch (error) {
      console.error('Error loading patient appointments:', error);
      setError('Failed to load patient appointments');
    }
  };

  const handlePatientSelect = (patient) => {
    setSelectedPatient(patient);
    loadPatientAppointments(patient.id);
  };

  const getFilteredPatients = () => {
    return patients.filter(patient =>
      patient.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );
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

  const filteredPatients = getFilteredPatients();

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <div className="page-header">
        <h1>
          <i className="fas fa-user-injured"></i>
          My Patients
        </h1>
        <button onClick={loadPatients} className="btn btn-primary">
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

      <div className="row">
        {/* Patients List */}
        <div className="col-md-4">
          <div className="card">
            <div className="card-header">
              <h5>Patients ({filteredPatients.length})</h5>
              <div className="form-group" style={{ marginTop: '1rem', marginBottom: 0 }}>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search patients..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="card-body" style={{ padding: 0, maxHeight: '600px', overflowY: 'auto' }}>
              {loading ? (
                <div style={{ textAlign: 'center', padding: '2rem' }}>
                  <i className="fas fa-spinner fa-spin"></i>
                  <p>Loading patients...</p>
                </div>
              ) : (
                <div className="list-group list-group-flush">
                  {filteredPatients.map(patient => (
                    <div
                      key={patient.id}
                      className={`list-group-item list-group-item-action ${
                        selectedPatient?.id === patient.id ? 'active' : ''
                      }`}
                      onClick={() => handlePatientSelect(patient)}
                      style={{ cursor: 'pointer' }}
                    >
                      <div className="d-flex w-100 justify-content-between">
                        <h6 className="mb-1">{patient.name}</h6>
                        <small>{patient.appointment_count} appointments</small>
                      </div>
                      <p className="mb-1">{patient.email}</p>
                      <small>Last visit: {patient.last_appointment ? 
                        new Date(patient.last_appointment).toLocaleDateString() : 'Never'}</small>
                    </div>
                  ))}
                  
                  {filteredPatients.length === 0 && !loading && (
                    <div style={{ textAlign: 'center', padding: '2rem' }}>
                      <i className="fas fa-user-times fa-2x text-muted"></i>
                      <p className="text-muted">No patients found.</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Patient Details */}
        <div className="col-md-8">
          {selectedPatient ? (
            <div className="card">
              <div className="card-header">
                <h5>
                  <i className="fas fa-user"></i>
                  {selectedPatient.name}
                </h5>
              </div>
              <div className="card-body">
                {/* Patient Info */}
                <div className="patient-info" style={{ marginBottom: '2rem' }}>
                  <div className="row">
                    <div className="col-md-6">
                      <strong>Email:</strong>
                      <p>{selectedPatient.email}</p>
                    </div>
                    <div className="col-md-6">
                      <strong>Total Appointments:</strong>
                      <p>{selectedPatient.appointment_count}</p>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-6">
                      <strong>First Visit:</strong>
                      <p>{selectedPatient.first_appointment ? 
                        new Date(selectedPatient.first_appointment).toLocaleDateString() : 'N/A'}</p>
                    </div>
                    <div className="col-md-6">
                      <strong>Last Visit:</strong>
                      <p>{selectedPatient.last_appointment ? 
                        new Date(selectedPatient.last_appointment).toLocaleDateString() : 'N/A'}</p>
                    </div>
                  </div>
                </div>

                {/* Medical History Timeline */}
                <div className="medical-history">
                  <h6>Complete Medical History</h6>
                  {patientAppointments.length > 0 ? (
                    <div className="timeline-container">
                      {patientAppointments.map(apt => (
                        <div key={apt.id} className="medical-record-card" style={{
                          border: '1px solid #e5e7eb',
                          borderRadius: '8px',
                          padding: '1.5rem',
                          marginBottom: '1.5rem',
                          background: 'white'
                        }}>
                          <div className="record-header" style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '1rem',
                            paddingBottom: '0.5rem',
                            borderBottom: '1px solid #f3f4f6'
                          }}>
                            <div>
                              <h6 style={{ margin: 0, color: '#1f2937' }}>
                                {new Date(apt.appointment_date).toLocaleDateString()} at {apt.appointment_time}
                              </h6>
                              <p style={{ margin: '0.25rem 0', color: '#6b7280', fontSize: '0.875rem' }}>
                                {apt.reason}
                              </p>
                            </div>
                            <span className={`badge badge-${
                              apt.status === 'completed' ? 'success' :
                              apt.status === 'confirmed' ? 'info' :
                              apt.status === 'cancelled' ? 'danger' : 'warning'
                            }`}>
                              {apt.status}
                            </span>
                          </div>

                          {/* Diagnosis */}
                          {apt.diagnosis && (
                            <div style={{ marginBottom: '1rem' }}>
                              <strong style={{ color: '#374151' }}>Diagnosis:</strong>
                              <p style={{ margin: '0.25rem 0', color: '#dc2626', fontWeight: '500' }}>
                                {apt.diagnosis}
                              </p>
                            </div>
                          )}

                          {/* Vitals */}
                          {apt.vitals && (
                            <div style={{ marginBottom: '1rem' }}>
                              <strong style={{ color: '#374151' }}>Vital Signs:</strong>
                              <div style={{ 
                                display: 'grid', 
                                gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', 
                                gap: '0.5rem',
                                marginTop: '0.5rem',
                                padding: '0.75rem',
                                background: '#f9fafb',
                                borderRadius: '4px'
                              }}>
                                {Object.entries(apt.vitals).map(([key, value]) => (
                                  <div key={key} style={{ fontSize: '0.875rem' }}>
                                    <span style={{ fontWeight: '500', textTransform: 'uppercase' }}>{key}:</span>
                                    <span style={{ marginLeft: '0.25rem' }}>{value}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Clinical Notes */}
                          <div style={{ marginBottom: '1rem' }}>
                            <strong style={{ color: '#374151' }}>Clinical Notes:</strong>
                            <p style={{ 
                              margin: '0.5rem 0', 
                              color: '#6b7280',
                              background: '#f9fafb',
                              padding: '0.75rem',
                              borderRadius: '4px',
                              borderLeft: '4px solid #3b82f6'
                            }}>
                              {apt.notes || 'No notes recorded for this visit.'}
                            </p>
                          </div>

                          {/* Prescriptions */}
                          {apt.prescriptions && apt.prescriptions.length > 0 && (
                            <div>
                              <strong style={{ color: '#374151' }}>Prescriptions:</strong>
                              <div style={{ marginTop: '0.5rem' }}>
                                {apt.prescriptions.map((prescription, index) => (
                                  <div key={index} style={{
                                    background: '#fef3c7',
                                    border: '1px solid #f59e0b',
                                    borderRadius: '4px',
                                    padding: '0.75rem',
                                    marginBottom: '0.5rem'
                                  }}>
                                    <div style={{ fontWeight: '600', color: '#92400e' }}>
                                      <i className="fas fa-pills" style={{ marginRight: '0.5rem' }}></i>
                                      {prescription.medication}
                                    </div>
                                    <div style={{ fontSize: '0.875rem', color: '#78350f', marginTop: '0.25rem' }}>
                                      <strong>Dosage:</strong> {prescription.dosage}
                                    </div>
                                    <div style={{ fontSize: '0.875rem', color: '#78350f' }}>
                                      <strong>Duration:</strong> {prescription.duration}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div style={{ textAlign: 'center', padding: '2rem' }}>
                      <i className="fas fa-calendar-times fa-2x text-muted"></i>
                      <p className="text-muted">No appointment history found.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="card">
              <div className="card-body" style={{ textAlign: 'center', padding: '4rem' }}>
                <i className="fas fa-user-circle fa-4x text-muted"></i>
                <h5 style={{ marginTop: '1rem' }}>Select a Patient</h5>
                <p className="text-muted">Choose a patient from the list to view their details and appointment history.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorPatients;
