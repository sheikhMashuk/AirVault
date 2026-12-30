import { createContext, useContext, useEffect, useState } from 'react';
import { request } from '../api.js';

const TOKEN_KEY = 'airvault_token';

const AuthContext = createContext(null);

export function AuthProvider({ requiredRole, children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem(TOKEN_KEY)));

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) return;

    request('/auth/me', { token })
      .then((data) => startSession({ user: data.user, token }))
      .catch((error) => {
        if (error.status === 401) localStorage.removeItem(TOKEN_KEY);
      })
      .finally(() => setLoading(false));
  }, []);

  function startSession(session) {
    if (requiredRole && session.user.role !== requiredRole) {
      throw new Error('This account does not have admin access.');
    }
    localStorage.setItem(TOKEN_KEY, session.token);
    setUser(session.user);
  }

  async function login(credentials) {
    startSession(await request('/auth/login', { method: 'POST', body: credentials }));
  }

  async function register(details) {
    startSession(await request('/auth/register', { method: 'POST', body: details }));
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
