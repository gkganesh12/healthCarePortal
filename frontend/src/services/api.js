import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  getProfile: () => api.get('/auth/profile'),
};

// Resources API
export const resourcesAPI = {
  getAll: () => api.get('/resources'),
  getById: (id) => api.get(`/resources/${id}`),
  create: (resourceData) => api.post('/resources', resourceData),
};

// Messages API
export const messagesAPI = {
  create: (messageData) => api.post('/messages', messageData),
  getAll: () => api.get('/messages'),
  getUserMessages: () => api.get('/messages/my-messages'),
};

// Appointments API
export const appointmentsAPI = {
  getDoctors: () => api.get('/appointments/doctors'),
  getDoctorsByDepartment: (department) => api.get(`/appointments/doctors/department/${department}`),
  getDepartments: () => api.get('/appointments/departments'),
  bookAppointment: (appointmentData) => api.post('/appointments/book', appointmentData),
  getMyAppointments: () => api.get('/appointments/my-appointments'),
  getAllAppointments: () => api.get('/appointments/all'),
  updateAppointmentStatus: (id, status) => api.patch(`/appointments/${id}/status`, { status }),
  cancelAppointment: (id) => api.delete(`/appointments/${id}`),
};

// Activity Logs API
export const logsAPI = {
  getUserLogs: (userId, filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    return api.get(`/logs/user/${userId}?${params}`);
  },
  getUserSummary: (userId, days = 7) => api.get(`/logs/summary/${userId}?days=${days}`),
  getSecurityAlerts: (hours = 24) => api.get(`/logs/security-alerts?hours=${hours}`),
  getSystemStats: (days = 7) => api.get(`/logs/stats?days=${days}`),
  searchLogs: (searchCriteria) => api.post('/logs/search', searchCriteria),
  createManualLog: (logData) => api.post('/logs/manual', logData),
};

// Admin API
export const adminAPI = {
  getUsers: () => api.get('/admin/users'),
  getUserById: (id) => api.get(`/admin/users/${id}`),
  createUser: (userData) => api.post('/admin/users', userData),
  updateUser: (id, userData) => api.put(`/admin/users/${id}`, userData),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  getStats: () => api.get('/admin/stats'),
  getLogs: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return api.get(`/admin/logs?${queryString}`);
  },
};

// Doctor API
export const doctorAPI = {
  getMyAppointments: () => api.get('/doctors/my-appointments'),
  getMyPatients: () => api.get('/doctors/my-patients'),
  getPatientAppointments: (patientId) => api.get(`/doctors/patients/${patientId}/appointments`),
  updateAppointmentNotes: (id, notes) => api.patch(`/doctors/appointments/${id}/notes`, { notes }),
  getStats: () => api.get('/doctors/stats'),
};

export default api;
