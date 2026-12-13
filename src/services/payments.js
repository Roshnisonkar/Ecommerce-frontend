import api from './api';

const paymentsService = {
  createRazorpayOrder: (orderId) => api.post('/payments/razorpay/order', { orderId }),
  confirm: (payload) => api.post('/payments/confirm', payload),
  markFailed: (orderId, reason) => api.post('/payments/failed', { orderId, reason }),
  getForOrder: (orderId) => api.get(`/payments/order/${orderId}`),

  // Admin
  adminList: (params) => api.get('/payments', { params }),
  adminRefund: (id, payload) => api.post(`/payments/${id}/refund`, payload),
};

export default paymentsService;
