// ============================================================
// GIFT CFO Intelligence Hub — Login Page
// ============================================================
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
  const { login, DEMO_USERS } = useAuth();
  const [email, setEmail] = useState('admin@giftcfo.com');
  const [password, setPassword] = useState('demo');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login(email, password);
    if (!result.success) setError(result.error);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <div className="login-logo-icon">GC</div>
          <h1>GIFT CFO Intelligence Hub</h1>
          <p>Research • Product • Growth • Intelligence</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input className="form-input" type="email" value={email}
              onChange={e => setEmail(e.target.value)} placeholder="Enter email" required />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-input" type="password" value={password}
              onChange={e => setPassword(e.target.value)} placeholder="Any password (demo)" />
          </div>
          {error && <div className="form-error mb-4">{error}</div>}
          <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
            Sign In
          </button>
        </form>
        <div style={{ marginTop: '24px', padding: '16px', background: 'var(--color-bg)', borderRadius: '8px' }}>
          <div className="text-xs font-semibold text-muted mb-2">Demo Accounts</div>
          {DEMO_USERS.map(u => (
            <div key={u.id} className="text-xs text-secondary" style={{ marginBottom: '4px', cursor: 'pointer' }}
              onClick={() => setEmail(u.email)}>
              <strong>{u.role}</strong>: {u.email}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
