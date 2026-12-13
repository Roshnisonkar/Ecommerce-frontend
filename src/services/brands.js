import api from './api';

const brandsService = {
  list: (params) => api.get('/brands', { params }),
  getBySlug: (slug) => api.get(`/brands/${slug}`),
  create: (formData) =>
    api.post('/brands', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  update: (id, formData) =>
    api.patch(`/brands/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  remove: (id) => api.delete(`/brands/${id}`),
};

export default brandsService;
