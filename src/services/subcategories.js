import api from './api';

const subcategoriesService = {
  list: (params) => api.get('/subcategories', { params }),
  getBySlug: (slug) => api.get(`/subcategories/${slug}`),
};

export default subcategoriesService;
