import axios from 'axios';
import { Platform } from 'react-native';

// Host resolution:
// - If EXPO_PUBLIC_API_BASE_URL is set, use it directly.
// - Else, prefer emulator-safe defaults:
//     Android emulator -> 10.0.2.2
//     iOS simulator    -> localhost
// - For physical devices, override via EXPO_PUBLIC_API_HOST.
const EMULATOR_HOST = Platform.select({
  android: '10.0.2.2',
  ios: 'localhost',
}) || 'localhost';

// Default backend port when using `make run` (sets PORT=48080)
const DEFAULT_PORT = '48080';

const envBaseURL = process.env.EXPO_PUBLIC_API_BASE_URL;
const envHost = process.env.EXPO_PUBLIC_API_HOST;
const envPort = process.env.EXPO_PUBLIC_API_PORT;

const resolvedHost = envHost || EMULATOR_HOST;
const resolvedPort = envPort || DEFAULT_PORT;

const computedBaseURL = `http://${resolvedHost}:${resolvedPort}/api`;
const baseURL = envBaseURL ? envBaseURL.replace(/\/+$/, '') : computedBaseURL;

console.log('API Base URL:', baseURL);

const api = axios.create({
  baseURL,
  timeout: 10000, // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json',
    'Bypass-Tunnel-Reminder': 'true',
  },
});

export { api, baseURL };
