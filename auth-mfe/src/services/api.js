import axios from 'axios';
import { getAccessToken } from './accessToken';

const api = axios.create({
  baseURL: import.meta.env.VITE_AUTH_API_BASE_URL,
  withCredentials: false,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = getAccessToken();

  if (token) {
    config.headers.set('Authorization', `Bearer ${token}`);
  }

  return config;
});

export default api;
