import api from './index'

// 认证
export const auth = {
  login: (username, password) => api.post('/auth/login', { username, password }),
  register: (username, password, name) => api.post('/auth/register', { username, password, name }),
  getMe: () => api.get('/auth/me')
}

// 收购管理
export const purchase = {
  list: (params) => api.get('/purchase', { params }),
  get: (id) => api.get(`/purchase/${id}`),
  create: (data) => api.post('/purchase', data),
  update: (id, data) => api.put(`/purchase/${id}`, data),
  delete: (id) => api.delete(`/purchase/${id}`)
}

// 加工管理
export const processing = {
  list: (params) => api.get('/processing', { params }),
  get: (id) => api.get(`/processing/${id}`),
  create: (data) => api.post('/processing', data),
  updateStep: (id, step, data) => api.put(`/processing/${id}/step`, { step, data }),
  complete: (id, outputWeight) => api.put(`/processing/${id}/complete`, { outputWeight })
}

// 质检管理
export const quality = {
  list: (params) => api.get('/quality', { params }),
  get: (id) => api.get(`/quality/${id}`),
  create: (data) => api.post('/quality', data),
  judge: (id, data) => api.put(`/quality/${id}/judge`, data)
}

// 仓库管理
export const warehouse = {
  list: (params) => api.get('/warehouse', { params }),
  get: (id) => api.get(`/warehouse/${id}`),
  create: (data) => api.post('/warehouse', data),
  update: (id, data) => api.put(`/warehouse/${id}`, data)
}

// 客户管理
export const customer = {
  list: (params) => api.get('/customer', { params }),
  get: (id) => api.get(`/customer/${id}`),
  create: (data) => api.post('/customer', data),
  update: (id, data) => api.put(`/customer/${id}`, data),
  delete: (id) => api.delete(`/customer/${id}`)
}

// 订单管理
export const order = {
  list: (params) => api.get('/order', { params }),
  get: (id) => api.get(`/order/${id}`),
  create: (data) => api.post('/order', data),
  updateStatus: (id, status) => api.put(`/order/${id}/status`, { status }),
  confirm: (id) => api.put(`/order/${id}/confirm`),
  ship: (id) => api.put(`/order/${id}/ship`)
}

// 库存管理
export const inventory = {
  list: (params) => api.get('/inventory', { params }),
  get: (id) => api.get(`/inventory/${id}`),
  create: (data) => api.post('/inventory', data),
  out: (id, data) => api.post(`/inventory/${id}/out`, data),
  stats: () => api.get('/inventory/stats/summary')
}

// 追溯管理
export const trace = {
  list: (params) => api.get('/trace', { params }),
  query: (code) => api.get(`/trace/${code}`),
  generate: (data) => api.post('/trace/generate', data)
}
