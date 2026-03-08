import axios from 'axios';
const env = typeof process !== 'undefined' ? process.env || {} : {};
let defaultBase = 'http://127.0.0.1:48080/api';
try {
  const host = typeof window !== 'undefined' ? window.location.hostname : 'localhost';
  defaultBase =
    host === 'localhost' || host === '127.0.0.1'
      ? 'http://127.0.0.1:48080/api'
      : 'http://192.168.1.66:48080/api';
} catch {}
const baseURL = env.REACT_APP_SOCIUS_API_BASE || env.SOCIUS_API_BASE || defaultBase;
const api = axios.create({ baseURL, headers: { 'Content-Type': 'application/json' } });

try {
  const stored = typeof localStorage !== 'undefined' ? localStorage.getItem('socius_user') : null;
  if (stored) {
    const parsed = JSON.parse(stored);
    if (parsed && parsed.accessToken) {
      api.defaults.headers.common.Authorization = `Bearer ${parsed.accessToken}`;
    }
  }
} catch {}
export { api, baseURL };
