import { apiClient } from './apiClient';

function buildQuery(params) {
  const filtered = Object.entries(params).filter(([, v]) => v !== undefined && v !== '' && v !== null);
  if (!filtered.length) return '';
  return '?' + filtered.map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&');
}

export const plotApi = {
  getPlots: (filters = {}) => apiClient.get(`/plots${buildQuery(filters)}`),
  getPlotById: (id) => apiClient.get(`/plots/${id}`),
  createPlot: (data) => apiClient.post('/plots', data),
  updatePlot: (id, data) => apiClient.put(`/plots/${id}`, data),
  deletePlot: (id) => apiClient.delete(`/plots/${id}`),
};

export const favoriteApi = {
  add: (plotId) => apiClient.post('/favorites', { plotId }),
  getByUser: (userId) => apiClient.get(`/favorites/${userId}`),
  remove: (plotId) => apiClient.delete(`/favorites/${plotId}`),
};

export const inquiryApi = {
  create: (data) => apiClient.post('/inquiries', data),
  getByDealer: (dealerId) => apiClient.get(`/inquiries/dealer/${dealerId}`),
  respond: (id, response) => apiClient.patch(`/inquiries/${id}/respond`, { response }),
};

export const requirementApi = {
  create: (data) => apiClient.post('/requirements', data),
  getAll: () => apiClient.get('/requirements'),
  respond: (id, message) => apiClient.patch(`/requirements/${id}/respond`, { message }),
};

export const dealerApi = {
  getMyProfile: () => apiClient.get('/dealers/me'),
  updateProfile: (data) => apiClient.put('/dealers/me', data),
};

export const adminApi = {
  getUsers: () => apiClient.get('/admin/users'),
  getPendingPlots: () => apiClient.get('/admin/plots/pending'),
  getUnverifiedDealers: () => apiClient.get('/admin/dealers/unverified'),
  verifyDealer: (id) => apiClient.patch(`/admin/dealers/${id}/verify`),
  approvePlot: (id) => apiClient.patch(`/admin/plots/${id}/approve`),
  rejectPlot: (id) => apiClient.patch(`/admin/plots/${id}/reject`),
  verifyPlot: (id) => apiClient.patch(`/admin/plots/${id}/verify`),
  deletePlot: (id) => apiClient.delete(`/admin/plots/${id}`),
};
