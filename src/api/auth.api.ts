import axiosInstance from './axios';
import type { ApiResponse } from '../services/api.types';
import type {
  AuthResponse,
  LoginPayload,
  RegisterPayload,
  VerifyEmailPayload,
  ForgotPasswordPayload,
  ResetPasswordPayload,
  ChangePasswordPayload,
} from '../types/auth';

const auth = {
  login: (payload: LoginPayload) =>
    axiosInstance.post<ApiResponse<AuthResponse>>('/auth/login', payload),

  register: (payload: RegisterPayload) =>
    axiosInstance.post<ApiResponse<AuthResponse>>('/auth/register', payload),

  verifyEmail: (payload: VerifyEmailPayload) =>
    axiosInstance.post<ApiResponse>('/auth/verify-email', payload),

  resendVerification: (email: string) =>
    axiosInstance.post<ApiResponse>('/auth/resend-verification', { email }),

  forgotPassword: (payload: ForgotPasswordPayload) =>
    axiosInstance.post<ApiResponse>('/auth/forgot-password', payload),

  resetPassword: (payload: ResetPasswordPayload) =>
    axiosInstance.post<ApiResponse>('/auth/reset-password', payload),

  changePassword: (payload: ChangePasswordPayload) =>
    axiosInstance.post<ApiResponse>('/auth/change-password', payload),

  logout: () => axiosInstance.post<ApiResponse>('/auth/logout'),

  me: () => axiosInstance.get<ApiResponse<AuthResponse['user']>>('/auth/me'),
};

export default auth;
