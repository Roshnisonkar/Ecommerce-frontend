import api from './api';

const usersService = {
  getDashboard: () => api.get('/users/dashboard'),
  updateProfile: (payload) => api.patch('/users/profile', payload),
  updateAvatar: (formData) =>
    api.post('/users/avatar', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),

  // Addresses
  listAddresses: () => api.get('/addresses'),
  createAddress: (payload) => api.post('/addresses', payload),
  updateAddress: (id, payload) => api.patch(`/addresses/${id}`, payload),
  deleteAddress: (id) => api.delete(`/addresses/${id}`),
  setDefaultAddress: (id) => api.patch(`/addresses/${id}/default`),

  // Notifications
  listNotifications: (params) => api.get('/notifications', { params }),
  markNotificationRead: (id) => api.patch(`/notifications/${id}/read`),
  markAllNotificationsRead: () => api.patch('/notifications/read-all'),
  deleteNotification: (id) => api.delete(`/notifications/${id}`),

  // Admin
  adminList: (params) => api.get('/users', { params }),
  adminGetById: (id) => api.get(`/users/${id}`),
  adminUpdateStatus: (id, status) => api.patch(`/users/${id}/status`, { status }),
  adminUpdateRole: (id, role) => api.patch(`/users/${id}/role`, { role }),
};

export default usersService;
