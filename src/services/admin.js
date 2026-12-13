import api from './api';

const adminService = {
  getDashboardOverview: () => api.get('/admin/dashboard'),

  // Coupons
  listCoupons: (params) => api.get('/coupons', { params }),
  getCoupon: (id) => api.get(`/coupons/${id}`),
  createCoupon: (payload) => api.post('/coupons', payload),
  updateCoupon: (id, payload) => api.patch(`/coupons/${id}`, payload),
  deleteCoupon: (id) => api.delete(`/coupons/${id}`),

  // Inventory
  listInventory: (params) => api.get('/inventory', { params }),
  getLowStock: (params) => api.get('/inventory/low-stock', { params }),
  adjustStock: (payload) => api.post('/inventory/adjust', payload),
  getProductTransactions: (productId, params) =>
    api.get(`/inventory/transactions/${productId}`, { params }),

  // Reports
  getRevenueReport: (params) => api.get('/reports/revenue', { params }),
  getSalesReport: (params) => api.get('/reports/sales', { params }),
  getOrdersReport: (params) => api.get('/reports/orders', { params }),
  getCustomersReport: (params) => api.get('/reports/customers', { params }),
  getProductsReport: (params) => api.get('/reports/products', { params }),
  getCategoriesReport: (params) => api.get('/reports/categories', { params }),
};

export default adminService;
