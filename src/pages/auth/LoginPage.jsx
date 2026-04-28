// TODO: Feature 3 — R - Login & Logout (Partner)
// Gunakan mockData.js untuk validasi username & password
// Setelah login sukses, panggil login() dari useAuth()
// Redirect ke /dashboard setelah berhasil

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../components/shared/Toast';
import './AuthPage.css';

export default function LoginPage() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!form.username || !form.password) {
      setError('Username dan password wajib diisi.');
      return;
    }
    setLoading(true);
    setError('');
    // Simulasi delay API
    await new Promise(r => setTimeout(r, 400));
    const result = login(form.username, form.password);
    setLoading(false);
    if (result.success) {
      showToast('Berhasil masuk!');
      navigate('/dashboard');
    } else {
      setError(result.message);
    }
  };

  // Quick login helpers for demo
  const quickLogin = (username, password) => {
    setForm({ username, password });
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* Logo */}
        <div className="auth-logo">
          <div className="logo-mark">TT</div>
          <span className="auth-logo-text">TikTakTuk</span>
        </div>
        <p className="auth-subtitle">Platform Manajemen Pertunjukan & Tiket</p>

        <form className="auth-form" onSubmit={handleLogin}>
          <h2 className="auth-title">Masuk ke Akun Anda</h2>
          <p className="auth-desc">Gunakan kredensial Anda untuk mengakses platform</p>

          <div className="form-group">
            <label className="form-label">Username</label>
            <input
              className="form-input"
              placeholder="Masukkan username"
              value={form.username}
              onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
              autoComplete="username"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              className="form-input"
              type="password"
              placeholder="Masukkan password"
              value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              autoComplete="current-password"
            />
          </div>

          {error && <div className="auth-error">{error}</div>}

          <button className="btn btn-primary" style={{ width: '100%' }} type="submit" disabled={loading}>
            {loading ? 'Memproses...' : 'Masuk'}
          </button>
        </form>

        {/* Quick login demo */}
        <div className="quick-login">
          <p className="quick-login-label">Login cepat (demo):</p>
          <div className="quick-login-btns">
            <button className="btn btn-ghost btn-sm" onClick={() => quickLogin('admin1', 'admin123')}>Admin</button>
            <button className="btn btn-ghost btn-sm" onClick={() => quickLogin('organizer1', 'org123')}>Organizer</button>
            <button className="btn btn-ghost btn-sm" onClick={() => quickLogin('customer1', 'cust123')}>Customer</button>
          </div>
        </div>

        <p className="auth-footer">
          Belum punya akun? <Link to="/register">Daftar sekarang</Link>
        </p>
      </div>
    </div>
  );
}
