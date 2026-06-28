import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../api/auth.api';
import { setToken, loadToken } from '../api/apiClient';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    bootstrap();
  }, []);

  async function bootstrap() {
    try {
      const token = await loadToken();
      if (token) {
        const res = await authApi.getProfile();
        setUser(res.data);
      }
    } catch {
      await setToken(null);
    } finally {
      setLoading(false);
    }
  }

  async function login(email, password) {
    setError(null);
    const res = await authApi.login({ email, password });
    await setToken(res.data.token);
    setUser(res.data.user);
    return res.data.user;
  }

  async function register(data) {
    setError(null);
    const res = await authApi.register(data);
    await setToken(res.data.token);
    setUser(res.data.user);
    return res.data.user;
  }

  async function logout() {
    await setToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, error, setError, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
