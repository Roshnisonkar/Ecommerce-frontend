import api from './api';

const testimonialsService = {
  list: (params) => api.get('/testimonials', { params }),
};

export default testimonialsService;
