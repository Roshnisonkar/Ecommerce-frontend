import api from './api';

const jobsService = {
  list: (params) => api.get('/jobs', { params }),
  getBySlug: (slug) => api.get(`/jobs/${slug}`),
  apply: (jobId, formData) =>
    api.post(`/jobs/${jobId}/apply`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
};

export default jobsService;
