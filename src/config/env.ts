const apiUrl = typeof import.meta.env.VITE_API_URL === 'string'
  ? import.meta.env.VITE_API_URL.replace(/\/+$/, '')
  : '';
const appUrl = typeof import.meta.env.VITE_APP_URL === 'string' && import.meta.env.VITE_APP_URL
  ? import.meta.env.VITE_APP_URL.replace(/\/+$/, '')
  : 'http://localhost:5173';

export const env = {
  apiUrl: apiUrl || 'http://localhost:3000/v1',
  appUrl,
};
