import api from './api';

const reviewsService = {
  getTop: (params) => api.get('/reviews/top', { params }),
  getForProduct: (slug, params) => api.get(`/reviews/product/${slug}`, { params }),
  create: (slug, formData) =>
    api.post(`/reviews/product/${slug}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  update: (id, payload) => api.patch(`/reviews/${id}`, payload),
  remove: (id) => api.delete(`/reviews/${id}`),
  markHelpful: (id) => api.post(`/reviews/${id}/helpful`),

  // Admin
  adminList: (params) => api.get('/reviews/admin/list', { params }),
  adminModerate: (id, status) => api.patch(`/reviews/${id}/moderate`, { status }),
  adminReply: (id, message) => api.post(`/reviews/${id}/reply`, { message }),
};

export default reviewsService;
