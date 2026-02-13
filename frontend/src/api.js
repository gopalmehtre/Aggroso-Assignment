import axios from 'axios';

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  headers: { 'Content-Type': 'application/json' }
});

client.interceptors.response.use(
  (res) => res.data,
  (err) => {
    const message = err.response?.data?.message || err.message || 'Request failed';
    return Promise.reject(new Error(message));
  }
);

export const api = {
  getWorkflows: () => client.get('/workflows'),
  createWorkflow: (payload) => client.post('/workflows', payload),
  runWorkflow: (workflowId, payload) => client.post(`/run/${workflowId}`, payload),
  getRuns: (limit = 5) => client.get(`/runs?limit=${limit}`),
  getHealth: () => client.get('/health')
};