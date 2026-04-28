import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './components/shared/Toast';
import { useAuth } from './hooks/useAuth';

// Layout
import Navbar from './components/navbar/Navbar';

// Auth pages
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ProfilePage from './pages/auth/ProfilePage';

// Dashboard
import DashboardPage from './pages/dashboard/DashboardPage';

// Implemented features (Member 1)
import ArtistPage from './pages/artist/ArtistPage';
import TicketCategoryPage from './pages/ticketcategory/TicketCategoryPage';

// TODO pages (Partner)
import VenuePage from './pages/venue/VenuePage';
import EventPage from './pages/event/EventPage';
import OrderPage from './pages/order/OrderPage';
import TicketPage from './pages/ticket/TicketPage';
import SeatPage from './pages/seat/SeatPage';
import PromotionPage from './pages/promotion/PromotionPage';

// ---- Protected Route wrapper ----
function ProtectedRoute({ children, roles }) {
  const { user, role, loading } = useAuth();
  if (loading) return <div className="loading-spinner">Memuat...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(role)) return <Navigate to="/dashboard" replace />;
  return children;
}

// ---- Public layout (with Navbar) ----
function AppLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      {/* ---- Public routes (no auth required) ---- */}
      <Route path="/login" element={
        user ? <Navigate to="/dashboard" replace /> : <LoginPage />
      } />
      <Route path="/register" element={
        user ? <Navigate to="/dashboard" replace /> : <RegisterPage />
      } />

      {/* ---- Routes with Navbar ---- */}
      <Route path="/" element={<AppLayout><Navigate to={user ? '/dashboard' : '/events'} replace /></AppLayout>} />

      {/* Public browsing (no login needed) */}
      <Route path="/events" element={<AppLayout><EventPage /></AppLayout>} />
      <Route path="/venues" element={<AppLayout><VenuePage /></AppLayout>} />
      <Route path="/ticket-categories" element={<AppLayout><TicketCategoryPage /></AppLayout>} />
      <Route path="/promotions" element={<AppLayout><PromotionPage /></AppLayout>} />

      {/* Protected: login required */}
      <Route path="/artists" element={
        <ProtectedRoute>
          <AppLayout><ArtistPage /></AppLayout>
        </ProtectedRoute>
      } />
      {/* Protected: semua role yang sudah login */}
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <AppLayout><DashboardPage /></AppLayout>
        </ProtectedRoute>
      } />
      <Route path="/profile" element={
        <ProtectedRoute>
          <AppLayout><ProfilePage /></AppLayout>
        </ProtectedRoute>
      } />
      <Route path="/orders" element={
        <ProtectedRoute>
          <AppLayout><OrderPage /></AppLayout>
        </ProtectedRoute>
      } />
      <Route path="/my-tickets" element={
        <ProtectedRoute>
          <AppLayout><TicketPage /></AppLayout>
        </ProtectedRoute>
      } />

      {/* Protected: Admin & Organizer only */}
      <Route path="/seats" element={
        <ProtectedRoute roles={['admin', 'organizer']}>
          <AppLayout><SeatPage /></AppLayout>
        </ProtectedRoute>
      } />

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <AppRoutes />
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
