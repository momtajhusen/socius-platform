import axios from 'axios';

const baseURL = process.env.REACT_APP_SOCIUS_API_BASE || 'http://127.0.0.1:48080/api';

console.log('Admin API Base URL:', baseURL);

const api = axios.create({ baseURL, headers: { 'Content-Type': 'application/json' } });

try {
  const stored = typeof localStorage !== 'undefined' ? localStorage.getItem('socius_user') : null;
  if (stored) {
    const parsed = JSON.parse(stored);
    if (parsed && parsed.accessToken) {
      api.defaults.headers.common.Authorization = `Bearer ${parsed.accessToken}`;
    }
  }
} catch { }
export { api, baseURL };
