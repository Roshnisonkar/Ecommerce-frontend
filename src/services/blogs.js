import api from './api';

const blogsService = {
  list: (params) => api.get('/blogs', { params }),
  getBySlug: (slug) => api.get(`/blogs/${slug}`),
  getRelated: (slug, params) => api.get(`/blogs/${slug}/related`, { params }),
};

export default blogsService;
