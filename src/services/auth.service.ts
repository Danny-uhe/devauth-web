        // <-- Add this temporary line
const BASE_URL = import.meta.env.VITE_API_URL ?? "";

async function request<T>(
  path: string,
  method: string,
  body?: unknown,
  auth = false
): Promise<T> {
  const headers: HeadersInit = { "Content-Type": "application/json" };

  if (auth) {
    const token = localStorage.getItem("token");
    if (token) headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    credentials: "include",
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message ?? `Request failed: ${res.status}`);
  }

  const text = await res.text();
  return text ? JSON.parse(text) : ({} as T);
}

export interface AuthResponse {
  token?: string;
  message?: string;
  success?: boolean;
  result?: {
    name?: string;
    email?: string;
    verified?: boolean;
    createdAt?: string;
}
}
/** POST /api/auth/signup — backend only uses email + password */
export const signup = (name: string, email: string, password: string) =>
  request<AuthResponse>("/api/auth/signup", "POST", { name, email, password });

/** POST /api/auth/signin */
export const signin = (email: string, password: string) =>
  request<AuthResponse>("/api/auth/signin", "POST", { email, password });

/** POST /api/auth/signout */
export const signout = () =>
  request<AuthResponse>("/api/auth/signout", "POST", undefined, true);

/** PATCH /api/auth/send-verification-code — backend needs email in body */
export const sendVerificationCode = (email: string) =>
  request<AuthResponse>("/api/auth/send-verification-code", "PATCH", { email }, true);

/** PATCH /api/auth/verify-user — backend expects email + providedCode */
export const verifyUser = (email: string, providedCode: string) =>
  request<AuthResponse>("/api/auth/verify-user", "PATCH", { email, providedCode }, true);

/** PATCH /api/auth/change-password */
export const changePassword = (oldPassword: string, newPassword: string) =>
  request<AuthResponse>("/api/auth/change-password", "PATCH", { oldPassword, newPassword }, true);

/** PATCH /api/auth/forgot-password */
export const forgotPassword = (email: string) =>
  request<AuthResponse>("/api/auth/forgot-password", "PATCH", { email });

/** PATCH /api/auth/reset-password — backend expects email + providedCode + newPassword */
export const resetPassword = (email: string, providedCode: string, newPassword: string) =>
  request<AuthResponse>("/api/auth/reset-password", "PATCH", { email, providedCode, newPassword });

/** GET current user profile */
export const getCurrentUser = async () => {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("No authentication token");

  const res = await fetch(`${BASE_URL}/api/auth/me`, {
    method: "GET",
    headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    credentials: "include",
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message ?? `Failed to fetch user: ${res.status}`);
  }

  const data = await res.json();
  return data.user || data;   // Change to data if your backend doesn't use .user wrapper
};

const authService = {
  signup, signin, signout,
  sendVerificationCode, verifyUser,
  changePassword, forgotPassword, resetPassword,
};

/** GET /api/auth/me — Get current user profile */
// export const getCurrentUser = async () => {
//   const token = localStorage.getItem("token");
//   if (!token) throw new Error("No token");

//   const res = await fetch(`${BASE_URL}/api/auth/me`, {
//     method: "GET",
//     headers: {
//       "Authorization": `Bearer ${token}`,
//       "Content-Type": "application/json",
//     },
//     credentials: "include",
//   });

//   if (!res.ok) {
//     const err = await res.json().catch(() => ({}));
//     throw new Error(err.message ?? "Failed to fetch user");
//   }

//   const data = await res.json();
//   return data.user || data;   // adjust based on your backend response shape
// };

export default authService;