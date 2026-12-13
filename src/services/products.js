import api from './api';

const productsService = {
  list: (params) => api.get('/products', { params }),
  getBySlug: (slug) => api.get(`/products/${slug}`),
  getRelated: (slug) => api.get(`/products/${slug}/related`),
  getFeatured: () => api.get('/products/featured'),
  getBestSellers: () => api.get('/products/best-sellers'),
  getNewArrivals: () => api.get('/products/new-arrivals'),

  // Admin
  adminList: (params) => api.get('/products/admin/list', { params }),
  create: (formData) =>
    api.post('/products', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  update: (id, formData) =>
    api.patch(`/products/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  deleteImage: (id, imageId) => api.delete(`/products/${id}/images/${imageId}`),
  remove: (id) => api.delete(`/products/${id}`),
  toggleStatus: (id) => api.patch(`/products/${id}/toggle-status`),
  addVariant: (id, payload) => api.post(`/products/${id}/variants`, payload),
  updateVariant: (id, variantId, payload) => api.patch(`/products/${id}/variants/${variantId}`, payload),
  deleteVariant: (id, variantId) => api.delete(`/products/${id}/variants/${variantId}`),
};

export default productsService;
