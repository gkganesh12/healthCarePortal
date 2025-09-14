import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const AdminReports = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [reportData, setReportData] = useState(null);
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  useEffect(() => {
    loadReportData();
  }, [selectedPeriod]);

  const loadReportData = async () => {
    try {
      setLoading(true);
      // Mock report data
      const mockReportData = {
        userGrowth: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
          patients: [45, 52, 48, 61, 55, 67],
          doctors: [8, 10, 12, 15, 18, 20],
          total: [53, 62, 60, 76, 73, 87]
        },
        appointmentTrends: {
          labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
          scheduled: [23, 28, 31, 26],
          completed: [18, 22, 25, 21],
          cancelled: [5, 6, 6, 5]
        },
        departmentStats: [
          { name: 'Cardiology', appointments: 145, revenue: 72500 },
          { name: 'Dermatology', appointments: 98, revenue: 49000 },
          { name: 'Orthopedics', appointments: 87, revenue: 52200 },
          { name: 'Pediatrics', appointments: 76, revenue: 38000 },
          { name: 'General Medicine', appointments: 156, revenue: 62400 }
        ],
        systemMetrics: {
          totalUsers: 127,
          activeUsers: 89,
          totalAppointments: 456,
          completionRate: 78.5,
          averageWaitTime: 12.3,
          patientSatisfaction: 4.2
        }
      };
      setReportData(mockReportData);
    } catch (error) {
      console.error('Error loading report data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!user || user.role !== 'admin') {
    return (
      <div className="container" style={{ padding: '2rem 0' }}>
        <div className="alert alert-danger">
          <i className="fas fa-exclamation-triangle"></i>
          Access denied. Admin privileges required.
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container" style={{ padding: '2rem 0', textAlign: 'center' }}>
        <div className="loading-spinner">
          <i className="fas fa-spinner fa-spin fa-2x"></i>
          <p>Loading reports...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <div className="page-header">
        <h1>
          <i className="fas fa-chart-line"></i>
          System Reports & Analytics
        </h1>
        <div className="form-group" style={{ minWidth: '150px' }}>
          <select
            className="form-control"
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
          </select>
        </div>
      </div>

      {reportData && (
        <>
          {/* Key Metrics */}
          <div className="stats-grid" style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '1.5rem',
            marginBottom: '2rem'
          }}>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                <i className="fas fa-users"></i>
              </div>
              <div className="stat-content">
                <h3>{reportData.systemMetrics.totalUsers}</h3>
                <p>Total Users</p>
                <small>{reportData.systemMetrics.activeUsers} active</small>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
                <i className="fas fa-calendar-check"></i>
              </div>
              <div className="stat-content">
                <h3>{reportData.systemMetrics.totalAppointments}</h3>
                <p>Total Appointments</p>
                <small>{reportData.systemMetrics.completionRate}% completion rate</small>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
                <i className="fas fa-clock"></i>
              </div>
              <div className="stat-content">
                <h3>{reportData.systemMetrics.averageWaitTime}m</h3>
                <p>Avg Wait Time</p>
                <small>Patient processing time</small>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' }}>
                <i className="fas fa-star"></i>
              </div>
              <div className="stat-content">
                <h3>{reportData.systemMetrics.patientSatisfaction}/5</h3>
                <p>Patient Rating</p>
                <small>Average satisfaction</small>
              </div>
            </div>
          </div>

          {/* Charts Row */}
          <div className="row" style={{ marginBottom: '2rem' }}>
            <div className="col-md-6">
              <div className="card">
                <div className="card-header">
                  <h3>User Growth Trend</h3>
                </div>
                <div className="card-body">
                  <div className="chart-placeholder" style={{ 
                    height: '300px', 
                    background: 'linear-gradient(45deg, #f8f9fa, #e9ecef)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '8px'
                  }}>
                    <div style={{ textAlign: 'center' }}>
                      <i className="fas fa-chart-line fa-3x text-muted"></i>
                      <p className="text-muted mt-2">User Growth Chart</p>
                      <small className="text-muted">
                        Patients: {reportData.userGrowth.patients.reduce((a, b) => a + b, 0)} | 
                        Doctors: {reportData.userGrowth.doctors.reduce((a, b) => a + b, 0)}
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card">
                <div className="card-header">
                  <h3>Appointment Trends</h3>
                </div>
                <div className="card-body">
                  <div className="chart-placeholder" style={{ 
                    height: '300px', 
                    background: 'linear-gradient(45deg, #f8f9fa, #e9ecef)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '8px'
                  }}>
                    <div style={{ textAlign: 'center' }}>
                      <i className="fas fa-chart-bar fa-3x text-muted"></i>
                      <p className="text-muted mt-2">Appointment Analytics</p>
                      <small className="text-muted">
                        Scheduled: {reportData.appointmentTrends.scheduled.reduce((a, b) => a + b, 0)} | 
                        Completed: {reportData.appointmentTrends.completed.reduce((a, b) => a + b, 0)}
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Department Performance */}
          <div className="card" style={{ marginBottom: '2rem' }}>
            <div className="card-header">
              <h3>Department Performance</h3>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Department</th>
                      <th>Appointments</th>
                      <th>Revenue</th>
                      <th>Avg per Appointment</th>
                      <th>Performance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reportData.departmentStats.map((dept, index) => (
                      <tr key={index}>
                        <td>
                          <strong>{dept.name}</strong>
                        </td>
                        <td>{dept.appointments}</td>
                        <td>${dept.revenue.toLocaleString()}</td>
                        <td>${Math.round(dept.revenue / dept.appointments)}</td>
                        <td>
                          <div className="progress" style={{ height: '20px' }}>
                            <div 
                              className="progress-bar bg-success" 
                              style={{ 
                                width: `${(dept.appointments / Math.max(...reportData.departmentStats.map(d => d.appointments))) * 100}%` 
                              }}
                            ></div>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Export Options */}
          <div className="card">
            <div className="card-header">
              <h3>Export Reports</h3>
            </div>
            <div className="card-body">
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
                gap: '1rem' 
              }}>
                <button className="btn btn-outline-primary">
                  <i className="fas fa-file-pdf"></i>
                  Export PDF Report
                </button>
                <button className="btn btn-outline-success">
                  <i className="fas fa-file-excel"></i>
                  Export Excel Data
                </button>
                <button className="btn btn-outline-info">
                  <i className="fas fa-file-csv"></i>
                  Export CSV Data
                </button>
                <button className="btn btn-outline-secondary" onClick={loadReportData}>
                  <i className="fas fa-sync-alt"></i>
                  Refresh Data
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AdminReports;
