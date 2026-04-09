import axios from 'axios';

// Admin auth removed: no tokens, no Authorization headers.
export const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

// Kept for backward compatibility with components, but now no-ops.
export function getToken() {
  return '';
}

export function setToken() {
  // no-op
}

export const api = axios.create({
  baseURL: API_BASE,
  timeout: 8000,
});
