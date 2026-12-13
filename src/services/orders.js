import api from './api';

const ordersService = {
  checkout: (payload) => api.post('/orders/checkout', payload),
  getMyOrders: (params) => api.get('/orders/my-orders', { params }),
  getMyOrderById: (id) => api.get(`/orders/my-orders/${id}`),
  track: (id) => api.get(`/orders/my-orders/${id}/track`),
  cancel: (id, reason) => api.post(`/orders/my-orders/${id}/cancel`, { reason }),

  // Admin
  adminList: (params) => api.get('/orders', { params }),
  adminGetById: (id) => api.get(`/orders/${id}`),
  adminUpdateStatus: (id, payload) => api.patch(`/orders/${id}/status`, payload),
  adminUpdatePaymentStatus: (id, paymentStatus) =>
    api.patch(`/orders/${id}/payment-status`, { paymentStatus }),
};

export default ordersService;
