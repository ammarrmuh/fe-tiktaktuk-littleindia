// TODO: Feature 4 — RU - Dashboard Pengguna (Partner)
// Tampilkan statistik dan informasi sesuai role pengguna
// Admin: total user, total acara, omzet, promosi aktif
// Organizer: acara aktif, tiket terjual, revenue, venue mitra
// Customer: tiket aktif, acara diikuti, kode promo, total belanja

import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { customers, organizers, orders, events, tickets, promotions } from '../../data/mockData';
import { formatRupiah } from '../../utils/helpers';
import { getInitials } from '../../utils/helpers';
import './DashboardPage.css';

export default function DashboardPage() {
  const { user, role, isAdmin, isOrganizer, isCustomer } = useAuth();

  if (isAdmin) return <AdminDashboard user={user} />;
  if (isOrganizer) return <OrganizerDashboard user={user} />;
  if (isCustomer) return <CustomerDashboard user={user} />;

  return (
    <div className="page-wrapper">
      <div className="page-container">
        <div className="todo-page">
          <div className="todo-badge">Dashboard</div>
          <h2>Selamat datang di TikTakTuk</h2>
          <p>Silakan login untuk mengakses dashboard.</p>
          <Link to="/login" className="btn btn-primary" style={{ marginTop: 16 }}>Login Sekarang</Link>
        </div>
      </div>
    </div>
  );
}

function AdminDashboard({ user }) {
  const totalRevenue = orders.filter(o => o.payment_status === 'Paid').reduce((s, o) => s + o.total_amount, 0);
  const activePromos = promotions.filter(p => new Date(p.end_date) >= new Date()).length;

  return (
    <div className="page-wrapper">
      <div className="page-container">
        <div className="dashboard-hero dashboard-hero-admin">
          <div>
            <p className="dashboard-role-label">Administrator</p>
            <h1 className="dashboard-greeting">System Console</h1>
            <p style={{ color: 'var(--color-text-muted)', fontSize: 14 }}>Pantau dan kelola platform TikTakTuk</p>
          </div>
          <Link to="/promotions" className="btn btn-primary">Promosi</Link>
        </div>

        <div className="stat-grid" style={{ marginTop: 28 }}>
          <DashStat label="Total Pengguna" value="12" sub="Pengguna aktif" icon="👥" />
          <DashStat label="Total Acara" value={events.length} sub="Bulan ini" icon="📅" />
          <DashStat label="Omzet Platform" value={formatRupiah(totalRevenue)} sub="Gross volume" icon="📈" valueSmall />
          <DashStat label="Promosi Aktif" value={activePromos} sub="Running campaigns" icon="🏷" />
        </div>

        <div className="dashboard-grid">
          <DashCard title="Infrastruktur Venue" action={{ label: 'Kelola Venue', to: '/venues' }}>
            <DashRow label="Total Venue Terdaftar" value="5 Lokasi" />
            <DashRow label="Reserved Seating" value="2 Venue" />
            <DashRow label="Kapasitas Terbesar" value="1.200 Kursi" />
          </DashCard>
          <DashCard title="Marketing & Promosi" action={{ label: 'Kelola Promosi', to: '/promotions' }}>
            <DashRow label="Promo Persentase" value={`${promotions.filter(p=>p.discount_type==='PERCENTAGE').length} Aktif`} />
            <DashRow label="Promo Potongan Nominal" value={`${promotions.filter(p=>p.discount_type==='NOMINAL').length} Aktif`} />
            <DashRow label="Total Penggunaan" value={`${promotions.reduce((s,p)=>s+p.times_used,0)} Kali`} />
          </DashCard>
        </div>

        <div className="todo-note">
          <span className="todo-badge" style={{ fontSize: 11 }}>TODO</span>
          <span style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>Dashboard admin dapat dilengkapi dengan grafik dan data lebih detail oleh partner (Feature 4).</span>
        </div>
      </div>
    </div>
  );
}

function OrganizerDashboard({ user }) {
  const orgName = user?.profile?.organizer_name || 'Organizer';
  const myEvents = events.filter(e => e.organizer_id === user?.profile?.organizer_id);

  return (
    <div className="page-wrapper">
      <div className="page-container">
        <div className="dashboard-hero dashboard-hero-organizer">
          <div>
            <p className="dashboard-role-label">Dashboard Penyelenggara</p>
            <h1 className="dashboard-greeting">{orgName}</h1>
            <p style={{ color: 'var(--color-text-muted)', fontSize: 14 }}>Kelola {myEvents.length} acara aktif Anda</p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Link to="/events" className="btn btn-secondary btn-sm">Kelola Acara</Link>
            <Link to="/venues" className="btn btn-primary btn-sm">Venue</Link>
          </div>
        </div>

        <div className="stat-grid" style={{ marginTop: 28 }}>
          <DashStat label="Acara Aktif" value={myEvents.length} sub="Dalam koordinasi" icon="📅" />
          <DashStat label="Tiket Terjual" value="1,243" sub="Total terjual" icon="🎟" />
          <DashStat label="Revenue" value={formatRupiah(4800000)} sub="Bulan ini" icon="📈" valueSmall />
          <DashStat label="Venue Mitra" value="3" sub="Lokasi aktif" icon="📍" />
        </div>

        <DashCard title="Performa Acara" action={{ label: 'Lihat Semua', to: '/events' }}>
          {myEvents.slice(0, 3).map(ev => (
            <DashEventRow key={ev.event_id} event={ev} />
          ))}
          {myEvents.length === 0 && <p style={{ color: 'var(--color-text-muted)', fontSize: 13 }}>Belum ada acara. Buat acara baru!</p>}
        </DashCard>

        <div className="todo-note">
          <span className="todo-badge" style={{ fontSize: 11 }}>TODO</span>
          <span style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>Dashboard organizer bisa dikembangkan dengan data real oleh partner (Feature 4).</span>
        </div>
      </div>
    </div>
  );
}

function CustomerDashboard({ user }) {
  const custName = user?.profile?.full_name || 'Pelanggan';
  const myOrders = orders.filter(o => o.customer_id === user?.profile?.customer_id);
  const totalSpend = myOrders.filter(o => o.payment_status === 'Paid').reduce((s, o) => s + o.total_amount, 0);
  const activePromos = promotions.filter(p => new Date(p.end_date) >= new Date()).length;

  return (
    <div className="page-wrapper">
      <div className="page-container">
        <div className="dashboard-hero dashboard-hero-customer">
          <div>
            <p className="dashboard-role-label">Selamat datang kembali</p>
            <h1 className="dashboard-greeting">{custName}</h1>
            <p style={{ color: 'var(--color-text-muted)', fontSize: 14 }}>3 acara menarik menunggu Anda</p>
          </div>
          <Link to="/events" className="btn btn-primary btn-sm">Cari Tiket</Link>
        </div>

        <div className="stat-grid" style={{ marginTop: 28 }}>
          <DashStat label="Tiket Aktif" value={tickets.length} sub="Siap digunakan" icon="🎟" />
          <DashStat label="Acara Diikuti" value={myOrders.length} sub="Total pengalaman" icon="📅" />
          <DashStat label="Kode Promo" value={activePromos} sub="Tersedia untuk Anda" icon="🏷" />
          <DashStat label="Total Belanja" value={formatRupiah(totalSpend)} sub="Bulan ini" icon="🛒" valueSmall />
        </div>

        <DashCard title="Tiket Mendatang" action={{ label: 'Lihat Semua', to: '/my-tickets' }}>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 13 }}>
            TODO: Tampilkan tiket mendatang milik customer ini (filter by customer_id).
          </p>
        </DashCard>

        <div className="todo-note">
          <span className="todo-badge" style={{ fontSize: 11 }}>TODO</span>
          <span style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>Dashboard customer bisa dikembangkan lebih lanjut oleh partner (Feature 4).</span>
        </div>
      </div>
    </div>
  );
}

// ---- Sub-components ----
function DashStat({ label, value, sub, icon, valueSmall }) {
  return (
    <div className="stat-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
        <div className="stat-label">{label}</div>
        <span style={{ fontSize: 18 }}>{icon}</span>
      </div>
      <div className={`stat-value ${valueSmall ? 'stat-value-sm' : ''}`}>{value}</div>
      {sub && <div style={{ fontSize: 12, color: 'var(--color-text-faint)', marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

function DashCard({ title, children, action }) {
  return (
    <div className="dashboard-card">
      <div className="dashboard-card-header">
        <span className="dashboard-card-title">{title}</span>
        {action && <Link to={action.to} className="dashboard-card-action">{action.label}</Link>}
      </div>
      <div className="dashboard-card-body">{children}</div>
    </div>
  );
}

function DashRow({ label, value }) {
  return (
    <div className="dash-row">
      <span style={{ color: 'var(--color-text-muted)', fontSize: 13 }}>{label}</span>
      <span style={{ fontWeight: 600, fontSize: 13 }}>{value}</span>
    </div>
  );
}

function DashEventRow({ event }) {
  return (
    <div className="dash-event-row">
      <div>
        <span className="dash-event-name">{event.event_title}</span>
        <span className="badge badge-green" style={{ marginLeft: 8, fontSize: 10 }}>LIVE</span>
      </div>
      <span style={{ fontSize: 12, color: 'var(--color-text-faint)' }}>›</span>
    </div>
  );
}
