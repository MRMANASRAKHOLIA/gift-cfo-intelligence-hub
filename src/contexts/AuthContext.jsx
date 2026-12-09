// ============================================================
// GIFT CFO Intelligence Hub — Auth Context
// ============================================================
import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const DEMO_USERS = [
  { id: 1, name: 'Admin User', email: 'admin@giftcfo.com', role: 'Admin' },
  { id: 2, name: 'Researcher', email: 'researcher@giftcfo.com', role: 'Researcher' },
  { id: 3, name: 'Editor', email: 'editor@giftcfo.com', role: 'Editor' },
  { id: 4, name: 'Viewer', email: 'viewer@giftcfo.com', role: 'Viewer' },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('giftcfo_user');
    if (saved) {
      try {
        setUser(JSON.parse(saved));
      } catch {
        localStorage.removeItem('giftcfo_user');
      }
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const found = DEMO_USERS.find(u => u.email === email);
    if (found) {
      setUser(found);
      localStorage.setItem('giftcfo_user', JSON.stringify(found));
      return { success: true };
    }
    return { success: false, error: 'Invalid credentials. Use demo emails.' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('giftcfo_user');
  };

  const hasRole = (roles) => {
    if (!user) return false;
    if (typeof roles === 'string') return user.role === roles;
    return roles.includes(user.role);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, hasRole, DEMO_USERS }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export default AuthContext;
