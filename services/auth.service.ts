// auth.service.ts
export const TOKEN_KEY = "token";

// Save token
export const setToken = (token: string) => {
  localStorage.setItem(TOKEN_KEY, token);
};

// Get token
export const getToken = (): string | null => {
  return localStorage.getItem(TOKEN_KEY);
};

// Remove token
export const clearToken = () => {
  localStorage.removeItem(TOKEN_KEY);
};

// Check if user is authenticated
export const isAuthenticated = (): boolean => {
  return !!getToken();
};
