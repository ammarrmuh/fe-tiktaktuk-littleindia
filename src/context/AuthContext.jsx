import React, { createContext, useState, useEffect } from 'react';
import { users, customers, organizers } from '../data/mockData';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore session dari localStorage saat app load
  useEffect(() => {
    const saved = localStorage.getItem('tiktaktuk_user');
    if (saved) {
      setUser(JSON.parse(saved));
    }
    setLoading(false);
  }, []);

  // LOGIN — cari user berdasarkan username & password
  // TODO (TK04): Ganti dengan API call ke backend
  const login = (username, password) => {
    const found = users.find(u => u.username === username && u.password === password);
    if (!found) return { success: false, message: 'Username atau password salah.' };

    let profile = null;
    if (found.role === 'customer') {
      profile = customers.find(c => c.user_id === found.user_id);
    } else if (found.role === 'organizer') {
      profile = organizers.find(o => o.user_id === found.user_id);
    } else if (found.role === 'admin') {
      profile = { full_name: 'Administrator', organizer_name: 'System Admin' };
    }

    const session = { ...found, profile };
    setUser(session);
    localStorage.setItem('tiktaktuk_user', JSON.stringify(session));
    return { success: true };
  };

  // LOGOUT
  const logout = () => {
    setUser(null);
    localStorage.removeItem('tiktaktuk_user');
  };

  // REGISTER — simpan user baru ke "database" dummy
  // TODO (TK04): Ganti dengan API call ke backend
  const register = (username, password, role, profileData) => {
    const exists = users.find(u => u.username === username);
    if (exists) return { success: false, message: 'Username sudah digunakan.' };
    // Dalam implementasi dummy ini kita tidak benar-benar persist ke array
    // karena array di mockData.js tidak reactive. Di TK04 ini akan jadi POST ke API.
    return { success: true };
  };

  const role = user?.role || 'guest';
  const isAdmin = role === 'admin';
  const isOrganizer = role === 'organizer';
  const isCustomer = role === 'customer';
  const isGuest = role === 'guest';

  const value = {
    user,
    role,
    isAdmin,
    isOrganizer,
    isCustomer,
    isGuest,
    login,
    logout,
    register,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
