import axios from 'axios';

const api = axios.create({
  baseURL: 'https://your-api-url.com/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// You can add interceptors here for auth token injection, error handling, etc.

export default api;
