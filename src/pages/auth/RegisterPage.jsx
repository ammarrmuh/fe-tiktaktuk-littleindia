// TODO: Feature 2 — C - Pengguna / Register (Partner)
// Form registrasi untuk Customer dan Organizer
// Setelah submit, panggil register() dari useAuth()
// Redirect ke /login setelah berhasil

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useToast } from '../../components/shared/Toast';
import './AuthPage.css';

const ROLES = [
  { value: 'customer', label: '👤 Pelanggan', desc: 'Beli dan kelola tiket untuk acara favorit Anda' },
  { value: 'organizer', label: '🏢 Penyelenggara', desc: 'Buat dan kelola acara serta venue Anda' },
];

export default function RegisterPage() {
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [step, setStep] = useState(1); // 1 = pilih role, 2 = isi form
  const [selectedRole, setSelectedRole] = useState('');
  const [form, setForm] = useState({ full_name: '', email: '', phone_number: '', username: '', password: '', confirmPassword: '', agreed: false });
  const [errors, setErrors] = useState({});

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    setStep(2);
  };

  const validate = () => {
    const errs = {};
    if (!form.full_name.trim()) errs.full_name = 'Nama lengkap wajib diisi.';
    if (!form.username.trim()) errs.username = 'Username wajib diisi.';
    if (!form.password || form.password.length < 6) errs.password = 'Password minimal 6 karakter.';
    if (form.password !== form.confirmPassword) errs.confirmPassword = 'Password tidak sama.';
    if (!form.agreed) errs.agreed = 'Anda harus menyetujui syarat & ketentuan.';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    // TODO (TK04): Ganti dengan POST ke API
    showToast('Akun berhasil dibuat! Silakan login.');
    navigate('/login');
  };

  const roleLabel = selectedRole === 'organizer' ? 'Penyelenggara' : 'Pelanggan';

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="logo-mark">TT</div>
          <span className="auth-logo-text">TikTakTuk</span>
        </div>
        <p className="auth-subtitle">Daftar untuk Memulai</p>

        {step === 1 && (
          <div className="role-picker">
            <h2 className="auth-title">Jenis Pengguna</h2>
            <p className="auth-desc">Pilih jenis akun yang sesuai dengan kebutuhan Anda</p>
            <div className="role-options">
              {ROLES.map(r => (
                <button key={r.value} className="role-option" onClick={() => handleRoleSelect(r.value)}>
                  <span className="role-option-label">{r.label}</span>
                  <span className="role-option-desc">{r.desc}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <form className="auth-form" onSubmit={handleSubmit}>
            <button type="button" className="back-btn" onClick={() => setStep(1)}>← Kembali</button>
            <h2 className="auth-title">Daftar sebagai {roleLabel}</h2>
            <p className="auth-desc">Buat akun baru untuk memulai pengalaman Anda</p>

            <div className="form-group">
              <label className="form-label">{selectedRole === 'organizer' ? 'Nama Organizer' : 'Nama Lengkap'}</label>
              <input className={`form-input ${errors.full_name ? 'input-error' : ''}`} placeholder="Masukkan nama lengkap"
                value={form.full_name} onChange={e => setForm(f => ({ ...f, full_name: e.target.value }))} />
              {errors.full_name && <div className="form-error">{errors.full_name}</div>}
            </div>

            <div className="form-group">
              <label className="form-label">Email</label>
              <input className="form-input" type="email" placeholder="Masukkan email"
                value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
            </div>

            <div className="form-group">
              <label className="form-label">Nomor Telepon</label>
              <input className="form-input" placeholder="Masukkan nomor telepon"
                value={form.phone_number} onChange={e => setForm(f => ({ ...f, phone_number: e.target.value }))} />
            </div>

            <div className="form-group">
              <label className="form-label">Username</label>
              <input className={`form-input ${errors.username ? 'input-error' : ''}`} placeholder="Pilih username"
                value={form.username} onChange={e => setForm(f => ({ ...f, username: e.target.value }))} />
              {errors.username && <div className="form-error">{errors.username}</div>}
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input className={`form-input ${errors.password ? 'input-error' : ''}`} type="password" placeholder="Minimal 6 karakter"
                value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} />
              {errors.password && <div className="form-error">{errors.password}</div>}
            </div>

            <div className="form-group">
              <label className="form-label">Konfirmasi Password</label>
              <input className={`form-input ${errors.confirmPassword ? 'input-error' : ''}`} type="password" placeholder="Konfirmasi password"
                value={form.confirmPassword} onChange={e => setForm(f => ({ ...f, confirmPassword: e.target.value }))} />
              {errors.confirmPassword && <div className="form-error">{errors.confirmPassword}</div>}
            </div>

            <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <input type="checkbox" id="agree" checked={form.agreed} onChange={e => setForm(f => ({ ...f, agreed: e.target.checked }))}
                style={{ width: 16, height: 16, accentColor: 'var(--color-accent)', flexShrink: 0 }} />
              <label htmlFor="agree" style={{ fontSize: 13, color: 'var(--color-text-muted)', cursor: 'pointer' }}>
                Saya setuju dengan <span style={{ color: 'var(--color-accent)' }}>Syarat & Ketentuan</span>
              </label>
            </div>
            {errors.agreed && <div className="form-error" style={{ marginTop: -10 }}>{errors.agreed}</div>}

            <button className="btn btn-primary" style={{ width: '100%' }} type="submit">Daftar</button>
          </form>
        )}

        <p className="auth-footer">
          Sudah punya akun? <Link to="/login">Login di sini</Link>
        </p>
      </div>
    </div>
  );
}
