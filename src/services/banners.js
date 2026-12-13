import api from './api';

const bannersService = {
  list: (params) => api.get('/banners', { params }),
};

export default bannersService;
