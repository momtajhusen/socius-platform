import axios from 'axios';

const LOCAL_API = 'http://127.0.0.1:48080/api';
const LIVE_API = 'https://socius-platform.onrender.com/api';

// __DEV__ is true in Expo dev, false in APK/production build
const baseURL = __DEV__ ? LOCAL_API : LIVE_API;

console.log(`API Base URL (${__DEV__ ? 'DEV' : 'PRODUCTION'}):`, baseURL);

const api = axios.create({
  baseURL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export { api, baseURL };
