// src/services/api.js
// Axios instance setup - placeholder for backend API integration

import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - attach auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('doctorToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('doctorToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ── Patient API Placeholders ─────────────────────────────
export const patientAPI = {
  getAll: (params) => api.get('/patients', { params }),
  getById: (id) => api.get(`/patients/${id}`),
  create: (data) => api.post('/patients', data),
  update: (id, data) => api.put(`/patients/${id}`, data),
  delete: (id) => api.delete(`/patients/${id}`),
  addReport: (id, report) => api.post(`/patients/${id}/reports`, report),
};

// ── Auth API ────────────────────────────────
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  updateProfile: (data) => api.put('/auth/update', data),
};

// ── Appointment API ────────────────────────────
export const appointmentAPI = {
  getToday: () => api.get('/appointments/today'),
  create: (data) => api.post('/appointments', data),
  updateStatus: (id, status) => api.put(`/appointments/${id}/status`, { status }),
  delete: (id) => api.delete(`/appointments/${id}`),
};

export default api;
