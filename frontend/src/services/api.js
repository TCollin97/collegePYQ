import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});


// Attach token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle expired token cleanly
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.replace('/login');   // 👈 prevents white screen crash
    }
    return Promise.reject(err);
  }
);

/* ---------------- AUTH ---------------- */

export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  getMe: () => api.get('/auth/me'),
};

/* ---------------- USERS ---------------- */

export const userAPI = {
  getUsers: () => api.get('/users'),
  deleteUser: (id) => api.delete(`/users/${id}`),
};

/* ---------------- SEMESTERS ---------------- */

export const semesterAPI = {
  getAll: () => api.get('/admin/semesters'),
  create: (data) => api.post('/admin/semesters', data),
};

/* ---------------- SUBJECTS ---------------- */

export const subjectAPI = {
  getAll: () => api.get('/admin/subjects'),
  getBySemester: (semesterId) => api.get(`/admin/subjects/semester/${semesterId}`),
  create: (data) => api.post('/admin/subjects', data),
};

/* ---------------- PAPERS ---------------- */

export const questionPaperAPI = {
  getApproved: (params) => api.get('/question-papers', { params }),
  getPending: () => api.get('/question-papers/pending'),
  approve: (id) => api.put(`/question-papers/${id}/approve`),
  reject: (id) => api.delete(`/question-papers/${id}/reject`),
  // Admin upload
  upload: (data) =>
    api.post('/admin/question-papers', data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  // Download
  download: (id) => api.get(`/question-papers/${id}/download`),
};

export default api;
