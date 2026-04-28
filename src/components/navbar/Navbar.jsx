import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { getInitials } from '../../utils/helpers';
import './Navbar.css';

// ---- Menu definitions per role ----
const guestMenu = [
  { label: 'Cari Event', path: '/events' },
  { label: 'Venue', path: '/venues' },
  { label: 'Artis', path: '/artists' },
  { label: 'Kategori Tiket', path: '/ticket-categories' },
  { label: 'Promosi', path: '/promotions' },
];

const adminMenu = [
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Manajemen Venue', path: '/venues' },
  { label: 'Manajemen Kursi', path: '/seats' },
  { label: 'Artis', path: '/artists' },
  { label: 'Kategori Tiket', path: '/ticket-categories' },
  { label: 'Manajemen Tiket', path: '/my-tickets' },
  { label: 'Semua Order', path: '/orders' },
  { label: 'Promosi', path: '/promotions' },
];

const organizerMenu = [
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Event Saya', path: '/events' },
  { label: 'Manajemen Venue', path: '/venues' },
  { label: 'Manajemen Kursi', path: '/seats' },
  { label: 'Kategori Tiket', path: '/ticket-categories' },
  { label: 'Manajemen Tiket', path: '/my-tickets' },
  { label: 'Semua Order', path: '/orders' },
  { label: 'Artis', path: '/artists' },
  { label: 'Promosi', path: '/promotions' },
];

const customerMenu = [
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Cari Event', path: '/events' },
  { label: 'Tiket Saya', path: '/my-tickets' },
  { label: 'Pesanan', path: '/orders' },
  { label: 'Promosi', path: '/promotions' },
  { label: 'Venue', path: '/venues' },
  { label: 'Artis', path: '/artists' },
];

const menuByRole = {
  guest: guestMenu,
  admin: adminMenu,
  organizer: organizerMenu,
  customer: customerMenu,
};

const roleColorMap = {
  admin: 'var(--color-admin)',
  organizer: 'var(--color-organizer)',
  customer: 'var(--color-customer)',
  guest: 'var(--color-text-muted)',
};

const roleLabelMap = {
  admin: 'Administrator',
  organizer: 'Penyelenggara',
  customer: 'Pelanggan',
  guest: 'Tamu',
};

export default function Navbar() {
  const { user, role, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const menu = menuByRole[role] || guestMenu;
  const displayName = user?.profile?.full_name || user?.profile?.organizer_name || user?.username || 'Tamu';

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path || (path !== '/' && location.pathname.startsWith(path));

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <Link to={user ? '/dashboard' : '/'} className="navbar-logo" onClick={() => setMobileOpen(false)}>
          <div className="logo-mark">TT</div>
          <span className="logo-text">TikTakTuk</span>
        </Link>

        {/* Desktop menu */}
        <ul className="navbar-menu">
          {menu.map(item => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`nav-link ${isActive(item.path) ? 'nav-link-active' : ''}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="navbar-right">
          {user ? (
            <div className="profile-trigger-wrapper">
              <button
                className="profile-trigger"
                onClick={() => setProfileOpen(p => !p)}
                aria-label="Profil"
              >
                <div
                  className="profile-avatar"
                  style={{ background: roleColorMap[role] + '22', border: `1.5px solid ${roleColorMap[role]}`, color: roleColorMap[role] }}
                >
                  {getInitials(displayName)}
                </div>
                <div className="profile-info">
                  <span className="profile-name">{displayName}</span>
                  <span className="profile-role" style={{ color: roleColorMap[role] }}>
                    {roleLabelMap[role]}
                  </span>
                </div>
                <span className={`profile-chevron ${profileOpen ? 'open' : ''}`}>▾</span>
              </button>

              {profileOpen && (
                <div className="profile-dropdown">
                  <div className="profile-dropdown-header">
                    <span className="profile-dropdown-name">{displayName}</span>
                    <span className="profile-dropdown-username">@{user.username}</span>
                  </div>
                  <div className="profile-dropdown-divider" />
                  <Link to="/profile" className="profile-dropdown-item" onClick={() => setProfileOpen(false)}>
                    <span>👤</span> Profil Saya
                  </Link>
                  <div className="profile-dropdown-divider" />
                  <button className="profile-dropdown-item profile-dropdown-logout" onClick={handleLogout}>
                    <span>→</span> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn btn-ghost btn-sm">Masuk</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Daftar</Link>
            </div>
          )}

          {/* Mobile hamburger */}
          <button className="hamburger" onClick={() => setMobileOpen(o => !o)} aria-label="Menu">
            <span className={`ham-line ${mobileOpen ? 'open' : ''}`} />
            <span className={`ham-line ${mobileOpen ? 'open' : ''}`} />
            <span className={`ham-line ${mobileOpen ? 'open' : ''}`} />
          </button>
        </div>
      </div>

      {/* Overlay for profile dropdown */}
      {profileOpen && <div className="nav-overlay" onClick={() => setProfileOpen(false)} />}

      {/* Mobile drawer */}
      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        <ul className="mobile-menu">
          {menu.map(item => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`mobile-nav-link ${isActive(item.path) ? 'nav-link-active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
          {!user && (
            <>
              <div className="mobile-menu-divider" />
              <li><Link to="/login" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>Masuk</Link></li>
              <li><Link to="/register" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>Daftar</Link></li>
            </>
          )}
          {user && (
            <>
              <div className="mobile-menu-divider" />
              <li>
                <button className="mobile-nav-link mobile-logout" onClick={() => { handleLogout(); setMobileOpen(false); }}>
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}
