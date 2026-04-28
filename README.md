# TikTakTuk Frontend

Platform manajemen pertunjukan & tiket — TK03 Basis Data CSGE602070.

---

## Tech Stack

- **React 18** + **Vite 5** — build tool modern, jauh lebih cepat dari CRA
- **React Router v6** — client-side routing
- **CSS Variables** — theming & design tokens (tanpa library eksternal, semua custom)
- **Context API** — global state (auth, role)

---

## Cara Menjalankan

### Prerequisites
- **Node.js >= 16.x** (direkomendasikan: 18.x atau 20.x)
- **npm >= 8.x**

### Install & Run
```bash
cd tiktaktuk
npm install
npm run dev
```

App berjalan di `http://localhost:3000` dan otomatis buka di browser.

### Build Production
```bash
npm run build
npm run preview   # preview hasil build
```

---

## Akun Demo (untuk testing)

| Role | Username | Password |
|------|----------|----------|
| Admin | `admin1` | `admin123` |
| Organizer | `organizer1` | `org123` |
| Customer | `customer1` | `cust123` |

> Atau klik tombol "Login cepat" di halaman login.

---

## Struktur Folder

```
src/
├── components/
│   ├── navbar/         # Navbar (Feature 1) ✅ SELESAI
│   └── shared/         # Modal, ConfirmDialog, Toast, TodoPage
├── context/
│   └── AuthContext.jsx # Global auth state (login, logout, role)
├── data/
│   └── mockData.js     # Semua dummy data — GANTI dengan API call di TK04
├── hooks/
│   └── useAuth.js      # Custom hook untuk akses AuthContext
├── pages/
│   ├── artist/         # Feature 9, 10 ✅ SELESAI
│   ├── auth/           # Login ✅ sebagian | Register ✅ sebagian | Profile TODO
│   ├── dashboard/      # Feature 4 ✅ skeleton ada, partner bisa lengkapi
│   ├── event/          # Feature 7, 8 TODO partner
│   ├── order/          # Feature 13, 14, 15 TODO partner
│   ├── promotion/      # Feature 16, 17 TODO partner
│   ├── seat/           # Feature 21, 22 TODO partner
│   ├── ticket/         # Feature 18, 19, 20 TODO partner
│   ├── ticketcategory/ # Feature 11, 12 ✅ SELESAI
│   └── venue/          # Feature 5, 6 TODO partner
├── utils/
│   └── helpers.js      # formatRupiah, formatDate, generateId, getInitials
├── App.jsx             # Routing utama + ProtectedRoute
├── index.css           # Global styles + CSS variables (design system)
└── main.jsx            # Entry point
```

---

## Pembagian Tugas

| No | Feature | PIC | Status |
|----|---------|-----|--------|
| 1 | Navbar (semua role) | Member 1 | ✅ SELESAI |
| 2 | C - Pengguna (Register) | Partner | 🟡 Skeleton ada, perlu connect |
| 3 | R - Login & Logout | Partner | 🟡 Skeleton ada, perlu connect |
| 4 | RU - Dashboard Pengguna | Partner | 🟡 Skeleton ada, perlu lengkapi |
| 5 | CUD - Venue | Partner | ⬜ TODO |
| 6 | R - Venue | Partner | ⬜ TODO |
| 7 | CU - Event | Partner | ⬜ TODO |
| 8 | R - Event | Partner | ⬜ TODO |
| 9 | CUD - Artist | Member 1 | ✅ SELESAI |
| 10 | R - Artist | Member 1 | ✅ SELESAI |
| 11 | CUD - Ticket Category | Member 1 | ✅ SELESAI |
| 12 | R - Ticket Category | Member 1 | ✅ SELESAI |
| 13 | C - Order | Partner | ⬜ TODO |
| 14 | R - Order | Partner | ⬜ TODO |
| 15 | UD - Order | Partner | ⬜ TODO |
| 16 | CUD - Promotion | Partner | ⬜ TODO |
| 17 | R - Promotion | Partner | ⬜ TODO |
| 18 | C - Tiket | Partner | ⬜ TODO |
| 19 | R - Tiket | Partner | ⬜ TODO |
| 20 | UD - Tiket | Partner | ⬜ TODO |
| 21 | CUD - Seat | Partner | ⬜ TODO |
| 22 | R - Seat | Partner | ⬜ TODO |

---

## Panduan Partner: Cara Implementasi Fitur Baru

### Langkah 1 — Buat page baru

Buat file di `src/pages/[namaFitur]/NamaPage.jsx`. Ganti isi `TodoPage` dengan implementasi kamu.

```jsx
// src/pages/venue/VenuePage.jsx
import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { venues as initialVenues } from '../../data/mockData';
import Modal from '../../components/shared/Modal';
import ConfirmDialog from '../../components/shared/ConfirmDialog';
import { useToast } from '../../components/shared/Toast';

export default function VenuePage() {
  const { isAdmin, isOrganizer } = useAuth();
  const { showToast } = useToast();
  const [venues, setVenues] = useState(initialVenues);
  // ... implement CRUD
}
```

### Langkah 2 — Daftarkan route di App.jsx (kalau belum ada)

Route sudah didaftarkan untuk semua fitur. Pastikan nama file match.

### Langkah 3 — Komponen siap pakai

#### Modal
```jsx
import Modal from '../../components/shared/Modal';
<Modal isOpen={show} onClose={() => setShow(false)} title="Judul">
  {/* isi */}
</Modal>
```

#### ConfirmDialog (untuk delete)
```jsx
import ConfirmDialog from '../../components/shared/ConfirmDialog';
<ConfirmDialog
  isOpen={showDelete}
  onClose={() => setShowDelete(false)}
  onConfirm={handleDelete}
  title="Hapus Data"
  message="Yakin mau hapus?"
/>
```

#### Toast notification
```jsx
import { useToast } from '../../components/shared/Toast';
const { showToast } = useToast();
showToast('Berhasil!', 'success');
showToast('Gagal!', 'error');
```

#### Cek role user
```jsx
import { useAuth } from '../../hooks/useAuth';
const { user, isAdmin, isOrganizer, isCustomer, isGuest } = useAuth();
```

### Langkah 4 — CSS classes siap pakai

Semua class ini sudah ada di `index.css`:
- Layout: `.page-wrapper`, `.page-container`, `.page-header`
- Tabel: `.table-wrapper`, `table thead th`, `table tbody td`
- Form: `.form-group`, `.form-label`, `.form-input`, `.form-select`, `.form-error`, `.form-row`
- Tombol: `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-danger`, `.btn-ghost`, `.btn-sm`
- Stats: `.stat-grid`, `.stat-card`, `.stat-label`, `.stat-value`
- Badge: `.badge`, `.badge-green`, `.badge-red`, `.badge-amber`, `.badge-blue`
- Toolbar: `.toolbar`, `.search-input-wrapper`
- Action buttons tabel: `.action-btn`, `.action-btn.edit`, `.action-btn.delete`

---

## Catatan Penting

- **Semua data masih DUMMY** (`src/data/mockData.js`). Di TK04, ganti semua `useState(initialData)` dengan fetch ke API backend.
- Jangan ubah `AuthContext.jsx` tanpa koordinasi (bilang dulu di grup)
- `generateId()` dari `utils/helpers.js` dipakai untuk generate ID dummy saat create — di TK04 ID akan di-generate oleh backend/database.
- Untuk fitur yang butuh data dari fitur lain (misalnya Order butuh Event & Ticket Category), datanya sudah ada di `mockData.js`.
