import api from './api';

const authService = {
  register: (payload) => api.post('/auth/register', payload),
  login: (payload) => api.post('/auth/login', payload),
  logout: () => api.post('/auth/logout'),
  logoutAllDevices: () => api.post('/auth/logout-all'),
  getMe: () => api.get('/auth/me'),
  forgotPassword: (payload) => api.post('/auth/forgot-password', payload),
  resetPassword: (payload) => api.post('/auth/reset-password', payload),
  changePassword: (payload) => api.post('/auth/change-password', payload),
  verifyEmail: (payload) => api.post('/auth/verify-email', payload),
  resendVerification: () => api.post('/auth/resend-verification'),
};

export default authService;
