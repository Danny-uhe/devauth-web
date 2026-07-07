import {
  createContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import authService from '../services/auth.service';
import { getToken, getStoredUser, clearAuthStorage } from '../utils/storage';
import type {
  AuthContextType,
  User,
  LoginPayload,
  RegisterPayload,
} from '../types/auth';

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<User | null>(null);
  const [token, setTokenState] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Rehydrate from localStorage on mount
  useEffect(() => {
    const storedToken = getToken();
    const storedUser = getStoredUser();
    if (storedToken && storedUser) {
      setTokenState(storedToken);
      setUserState(storedUser);
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (payload: LoginPayload) => {
    const data = await authService.login(payload);
    setTokenState(data.token);
    setUserState(data.user);
  }, []);

  const register = useCallback(async (payload: RegisterPayload) => {
    await authService.register(payload);
    // Don't set user/token after register — user must verify email first
  }, []);

  const logout = useCallback(() => {
    authService.logout();
    clearAuthStorage();
    setUserState(null);
    setTokenState(null);
  }, []);

  const setUser = useCallback((u: User) => {
    setUserState(u);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token && !!user,
        isLoading,
        login,
        register,
        logout,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
