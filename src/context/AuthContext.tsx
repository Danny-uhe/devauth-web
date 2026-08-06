import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import { signin, signup, signout } from '../services/auth.service';

interface User {
  fullName?: string;
  email?: string;
  isVerified?: boolean;
  createdAt?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (values: { email: string; password: string }) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false); // ✅ separate state
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    if (token && savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(
    async (values: { email: string; password: string }) => {
      const data = await signin(values.email, values.password);
      if (data.token) localStorage.setItem('token', data.token);
      if (data.result) {
        const userData: User = {
          fullName: data.result.name,
          email: data.result.email,
          isVerified: data.result.verified,
          createdAt: data.result.createdAt,
        };
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
      }
      setIsAuthenticated(true);
    },
    [],
  );

  const register = useCallback(
    async (name: string, email: string, password: string) => {
      const data = await signup(name, email, password);
      if (data.token) localStorage.setItem('token', data.token);
      if (data.result) {
        const userData: User = {
          fullName: data.result.name,
          email: data.result.email,
          isVerified: data.result.verified,
          createdAt: data.result.createdAt,
        };
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
      }
      setIsAuthenticated(true);
    },
    [],
  );

  const logout = useCallback(async () => {
    await signout().catch(() => {});
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setIsAuthenticated(false);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
};
