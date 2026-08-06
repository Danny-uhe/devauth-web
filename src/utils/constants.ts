export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000/api';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  SEND_VERIFICATION: '/send-verification', // ✅ add this
  VERIFY_USER: '/verify-user',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  CHANGE_PASSWORD: '/change-password',
  DASHBOARD: '/dashboard',
} as const;

export const TOKEN_KEY = 'devauth_token';
export const REFRESH_TOKEN_KEY = 'devauth_refresh_token';
export const USER_KEY = 'devauth_user';