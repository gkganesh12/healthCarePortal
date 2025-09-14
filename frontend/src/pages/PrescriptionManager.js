import React, { useState, useEffect } from 'react';
import { doctorAPI } from '../services/api';

const PrescriptionManager = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showNewPrescriptionModal, setShowNewPrescriptionModal] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState('');
  const [newPrescription, setNewPrescription] = useState({
    medication: '',
    dosage: '',
    frequency: '',
    duration: '',
    instructions: '',
    refills: 0
  });

  useEffect(() => {
    loadPrescriptions();
    loadPatients();
  }, []);

  const loadPrescriptions = async () => {
    try {
      setLoading(true);
      // Mock prescriptions data
      setPrescriptions([
        {
          id: 1,
          patient_name: 'John Smith',
          patient_id: 1,
          medication: 'Lisinopril 10mg',
          dosage: '10mg',
          frequency: 'Once daily',
          duration: '30 days',
          instructions: 'Take with food in the morning',
          refills: 2,
          prescribed_date: new Date().toISOString().split('T')[0],
          status: 'active'
        },
        {
          id: 2,
          patient_name: 'Sarah Johnson',
          patient_id: 2,
          medication: 'Metformin 500mg',
          dosage: '500mg',
          frequency: 'Twice daily',
          duration: '90 days',
          instructions: 'Take with meals',
          refills: 3,
          prescribed_date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          status: 'active'
        },
        {
          id: 3,
          patient_name: 'Mike Davis',
          patient_id: 3,
          medication: 'Atorvastatin 20mg',
          dosage: '20mg',
          frequency: 'Once daily at bedtime',
          duration: '90 days',
          instructions: 'Take at bedtime with water',
          refills: 5,
          prescribed_date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          status: 'active'
        }
      ]);
    } catch (error) {
      console.error('Error loading prescriptions:', error);
      setError('Failed to load prescriptions');
    } finally {
      setLoading(false);
    }
  };

  const loadPatients = async () => {
    try {
      // Mock patients data
      setPatients([
        { id: 1, name: 'John Smith', email: 'john@example.com' },
        { id: 2, name: 'Sarah Johnson', email: 'sarah@example.com' },
        { id: 3, name: 'Mike Davis', email: 'mike@example.com' },
        { id: 4, name: 'Emily Wilson', email: 'emily@example.com' },
        { id: 5, name: 'Robert Brown', email: 'robert@example.com' },
        { id: 6, name: 'Lisa Anderson', email: 'lisa@example.com' }
      ]);
    } catch (error) {
      console.error('Error loading patients:', error);
    }
  };

  const handleNewPrescription = async (e) => {
    e.preventDefault();
    try {
      const selectedPatientData = patients.find(p => p.id === parseInt(selectedPatient));
      if (!selectedPatientData) {
        setError('Please select a patient');
        return;
      }

      const prescription = {
        id: prescriptions.length + 1,
        patient_name: selectedPatientData.name,
        patient_id: selectedPatientData.id,
        ...newPrescription,
        prescribed_date: new Date().toISOString().split('T')[0],
        status: 'active'
      };

      setPrescriptions([prescription, ...prescriptions]);
      setShowNewPrescriptionModal(false);
      setNewPrescription({
        medication: '',
        dosage: '',
        frequency: '',
        duration: '',
        instructions: '',
        refills: 0
      });
      setSelectedPatient('');
      setError('');
    } catch (error) {
      console.error('Error creating prescription:', error);
      setError('Failed to create prescription');
    }
  };

  const updatePrescriptionStatus = (prescriptionId, status) => {
    setPrescriptions(prescriptions.map(p => 
      p.id === prescriptionId ? { ...p, status } : p
    ));
  };

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="sr-only">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Prescription Management</h2>
        <button 
          className="btn btn-primary"
          onClick={() => setShowNewPrescriptionModal(true)}
        >
          <i className="fas fa-plus me-2"></i>
          New Prescription
        </button>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {/* Prescriptions List */}
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Active Prescriptions</h5>
            </div>
            <div className="card-body">
              {prescriptions.length > 0 ? (
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Patient</th>
                        <th>Medication</th>
                        <th>Dosage</th>
                        <th>Frequency</th>
                        <th>Duration</th>
                        <th>Refills</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {prescriptions.map(prescription => (
                        <tr key={prescription.id}>
                          <td>
                            <strong>{prescription.patient_name}</strong>
                          </td>
                          <td>
                            <div>
                              <strong>{prescription.medication}</strong>
                              {prescription.instructions && (
                                <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                                  {prescription.instructions}
                                </div>
                              )}
                            </div>
                          </td>
                          <td>{prescription.dosage}</td>
                          <td>{prescription.frequency}</td>
                          <td>{prescription.duration}</td>
                          <td>
                            <span className="badge badge-info">
                              {prescription.refills} left
                            </span>
                          </td>
                          <td>{new Date(prescription.prescribed_date).toLocaleDateString()}</td>
                          <td>
                            <span className={`badge badge-${
                              prescription.status === 'active' ? 'success' :
                              prescription.status === 'completed' ? 'secondary' :
                              prescription.status === 'cancelled' ? 'danger' : 'warning'
                            }`}>
                              {prescription.status}
                            </span>
                          </td>
                          <td>
                            <div className="btn-group btn-group-sm">
                              {prescription.status === 'active' && (
                                <>
                                  <button 
                                    className="btn btn-outline-success btn-sm"
                                    onClick={() => updatePrescriptionStatus(prescription.id, 'completed')}
                                    title="Mark as Completed"
                                  >
                                    <i className="fas fa-check"></i>
                                  </button>
                                  <button 
                                    className="btn btn-outline-danger btn-sm"
                                    onClick={() => updatePrescriptionStatus(prescription.id, 'cancelled')}
                                    title="Cancel Prescription"
                                  >
                                    <i className="fas fa-times"></i>
                                  </button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '2rem' }}>
                  <i className="fas fa-prescription-bottle fa-2x text-muted"></i>
                  <p className="text-muted mt-2">No prescriptions found.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* New Prescription Modal */}
      {showNewPrescriptionModal && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">New Prescription</h5>
                <button 
                  type="button" 
                  className="btn-close"
                  onClick={() => setShowNewPrescriptionModal(false)}
                ></button>
              </div>
              <form onSubmit={handleNewPrescription}>
                <div className="modal-body">
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Patient *</label>
                      <select 
                        className="form-select"
                        value={selectedPatient}
                        onChange={(e) => setSelectedPatient(e.target.value)}
                        required
                      >
                        <option value="">Select Patient</option>
                        {patients.map(patient => (
                          <option key={patient.id} value={patient.id}>
                            {patient.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Medication *</label>
                      <input
                        type="text"
                        className="form-control"
                        value={newPrescription.medication}
                        onChange={(e) => setNewPrescription({...newPrescription, medication: e.target.value})}
                        placeholder="e.g., Lisinopril 10mg"
                        required
                      />
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-4 mb-3">
                      <label className="form-label">Dosage *</label>
                      <input
                        type="text"
                        className="form-control"
                        value={newPrescription.dosage}
                        onChange={(e) => setNewPrescription({...newPrescription, dosage: e.target.value})}
                        placeholder="e.g., 10mg"
                        required
                      />
                    </div>
                    <div className="col-md-4 mb-3">
                      <label className="form-label">Frequency *</label>
                      <select
                        className="form-select"
                        value={newPrescription.frequency}
                        onChange={(e) => setNewPrescription({...newPrescription, frequency: e.target.value})}
                        required
                      >
                        <option value="">Select Frequency</option>
                        <option value="Once daily">Once daily</option>
                        <option value="Twice daily">Twice daily</option>
                        <option value="Three times daily">Three times daily</option>
                        <option value="Four times daily">Four times daily</option>
                        <option value="As needed">As needed</option>
                        <option value="Every other day">Every other day</option>
                        <option value="Weekly">Weekly</option>
                      </select>
                    </div>
                    <div className="col-md-4 mb-3">
                      <label className="form-label">Duration *</label>
                      <select
                        className="form-select"
                        value={newPrescription.duration}
                        onChange={(e) => setNewPrescription({...newPrescription, duration: e.target.value})}
                        required
                      >
                        <option value="">Select Duration</option>
                        <option value="7 days">7 days</option>
                        <option value="14 days">14 days</option>
                        <option value="30 days">30 days</option>
                        <option value="60 days">60 days</option>
                        <option value="90 days">90 days</option>
                        <option value="6 months">6 months</option>
                        <option value="1 year">1 year</option>
                      </select>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-8 mb-3">
                      <label className="form-label">Instructions</label>
                      <textarea
                        className="form-control"
                        rows="3"
                        value={newPrescription.instructions}
                        onChange={(e) => setNewPrescription({...newPrescription, instructions: e.target.value})}
                        placeholder="Special instructions for the patient..."
                      />
                    </div>
                    <div className="col-md-4 mb-3">
                      <label className="form-label">Refills</label>
                      <select
                        className="form-select"
                        value={newPrescription.refills}
                        onChange={(e) => setNewPrescription({...newPrescription, refills: parseInt(e.target.value)})}
                      >
                        <option value="0">0 refills</option>
                        <option value="1">1 refill</option>
                        <option value="2">2 refills</option>
                        <option value="3">3 refills</option>
                        <option value="4">4 refills</option>
                        <option value="5">5 refills</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button 
                    type="button" 
                    className="btn btn-secondary"
                    onClick={() => setShowNewPrescriptionModal(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Create Prescription
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PrescriptionManager;
