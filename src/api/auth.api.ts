import axiosInstance from './axios';
import type { ApiResponse } from '../services/api.types';
import type {
  AuthResponse,
  LoginPayload,
  SignupPayload,
  VerifyEmailPayload,
  ForgotPasswordPayload,
  ResetPasswordPayload,
  ChangePasswordPayload,
} from '../types/auth';

const auth = {
  // ✅ POST /api/auth/signup  — body: { name, email, password }
  register: (payload: SignupPayload) =>
    axiosInstance.post<ApiResponse<AuthResponse>>('/auth/signup', payload),

  // ✅ POST /api/auth/signin  — body: { email, password }
  login: (payload: LoginPayload) =>
    axiosInstance.post<ApiResponse<AuthResponse>>('/auth/signin', payload),

  // ✅ POST /api/auth/signout  — no body (token sent in header automatically)
  logout: () =>
    axiosInstance.post<ApiResponse>('/auth/signout'),

  // ✅ PATCH /api/auth/send-verification-code  — protected (token in header)
  resendVerification: (email: string) =>
    axiosInstance.patch<ApiResponse>('/auth/send-verification-code', { email }),

  // ✅ PATCH /api/auth/verify-user  — protected (token in header)
  verifyEmail: (payload: VerifyEmailPayload) =>
    axiosInstance.patch<ApiResponse>('/auth/verify-user', payload),

  // ✅ PATCH /api/auth/forgot-password  — body: { email }
  forgotPassword: (payload: ForgotPasswordPayload) =>
    axiosInstance.patch<ApiResponse>('/auth/forgot-password', payload),

  // ✅ PATCH /api/auth/change-password  — body: { oldPassword, newPassword }
  changePassword: (payload: ChangePasswordPayload) =>
    axiosInstance.patch<ApiResponse>('/auth/change-password', payload),

  // ⚠️ NOT IN BACKEND YET — reset-password endpoint needed
  // Ask your backend dev to add: PATCH /api/auth/reset-password
  // body: { email, code, newPassword }
  resetPassword: (payload: ResetPasswordPayload) =>
    axiosInstance.patch<ApiResponse>('/auth/reset-password', payload),

  // ⚠️ NOT IN BACKEND YET — get current user endpoint needed
  // Ask your backend dev to add: GET /api/auth/me
  // returns: { id, name, email, isVerified, createdAt }
  me: () =>
    axiosInstance.get<ApiResponse<AuthResponse['user']>>('/auth/me'),
};

export default auth;
