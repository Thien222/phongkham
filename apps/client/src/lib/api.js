import axios from 'axios';

export const api = axios.create({ baseURL: '/api' });

export async function fetchPatients(q) {
  const res = await api.get('/patients', { params: { q } });
  return res.data;
}

export async function createPatient(data) {
  const res = await api.post('/patients', data);
  return res.data;
}

export async function createRefraction(payload) {
  const res = await api.post('/refractions', payload);
  return res.data;
}

export async function fetchProducts() {
  const res = await api.get('/products');
  return res.data;
}

export async function fetchInvoices() {
  const res = await api.get('/invoices');
  return res.data;
}


