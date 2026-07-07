import authApi from '../api/auth.api';
import { setToken, setStoredUser, clearAuthStorage } from '../utils/storage';
import type {
  LoginPayload,
  RegisterPayload,
  VerifyEmailPayload,
  ForgotPasswordPayload,
  ResetPasswordPayload,
  ChangePasswordPayload,
  AuthResponse,
} from '../types/auth';

function extractMessage(error: unknown): string {
  if (
    error &&
    typeof error === 'object' &&
    'response' in error &&
    (error as { response?: { data?: { message?: string } } }).response?.data?.message
  ) {
    return (error as { response: { data: { message: string } } }).response.data.message;
  }
  return 'Something went wrong. Please try again.';
}

const authService = {
  async login(payload: LoginPayload): Promise<AuthResponse> {
    try {
      const { data } = await authApi.login(payload);
      if (!data.data) throw new Error(data.message);
      setToken(data.data.token);
      setStoredUser(data.data.user);
      return data.data;
    } catch (err) {
      throw new Error(extractMessage(err));
    }
  },

  async register(payload: RegisterPayload): Promise<AuthResponse> {
    try {
      const { data } = await authApi.register(payload);
      if (!data.data) throw new Error(data.message);
      return data.data;
    } catch (err) {
      throw new Error(extractMessage(err));
    }
  },

  async verifyEmail(payload: VerifyEmailPayload): Promise<string> {
    try {
      const { data } = await authApi.verifyEmail(payload);
      return data.message;
    } catch (err) {
      throw new Error(extractMessage(err));
    }
  },

  async resendVerification(email: string): Promise<string> {
    try {
      const { data } = await authApi.resendVerification(email);
      return data.message;
    } catch (err) {
      throw new Error(extractMessage(err));
    }
  },

  async forgotPassword(payload: ForgotPasswordPayload): Promise<string> {
    try {
      const { data } = await authApi.forgotPassword(payload);
      return data.message;
    } catch (err) {
      throw new Error(extractMessage(err));
    }
  },

  async resetPassword(payload: ResetPasswordPayload): Promise<string> {
    try {
      const { data } = await authApi.resetPassword(payload);
      return data.message;
    } catch (err) {
      throw new Error(extractMessage(err));
    }
  },

  async changePassword(payload: ChangePasswordPayload): Promise<string> {
    try {
      const { data } = await authApi.changePassword(payload);
      return data.message;
    } catch (err) {
      throw new Error(extractMessage(err));
    }
  },

  logout(): void {
    authApi.logout().catch(() => {});
    clearAuthStorage();
  },
};

export default authService;
