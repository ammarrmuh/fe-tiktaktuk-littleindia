import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { ticketCategories as initialCategories, events } from '../../data/mockData';
import Modal from '../../components/shared/Modal';
import ConfirmDialog from '../../components/shared/ConfirmDialog';
import { useToast } from '../../components/shared/Toast';
import { formatRupiah, generateId } from '../../utils/helpers';
import './TicketCategoryPage.css';

const EMPTY_FORM = { category_name: '', quota: '', price: '', tevent_id: '' };

export default function TicketCategoryPage() {
  const { isAdmin, isOrganizer } = useAuth();
  const { showToast } = useToast();
  const canManage = isAdmin || isOrganizer;

  // TODO (TK04): Ganti dengan API call ke backend
  const [categories, setCategories] = useState(initialCategories);
  const [search, setSearch] = useState('');
  const [filterEvent, setFilterEvent] = useState('');

  // Modal states
  const [showCreate, setShowCreate] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  // ---- Filtering ----
  const filtered = categories.filter(c => {
    const matchSearch = c.category_name.toLowerCase().includes(search.toLowerCase());
    const matchEvent = !filterEvent || c.tevent_id === filterEvent;
    return matchSearch && matchEvent;
  });

  // Sort by event title, then category name
  const sortedFiltered = [...filtered].sort((a, b) => {
    const evA = events.find(e => e.event_id === a.tevent_id)?.event_title || '';
    const evB = events.find(e => e.event_id === b.tevent_id)?.event_title || '';
    if (evA !== evB) return evA.localeCompare(evB);
    return a.category_name.localeCompare(b.category_name);
  });

  // ---- Stats ----
  const totalQuota = categories.reduce((s, c) => s + c.quota, 0);
  const maxPrice = Math.max(...categories.map(c => c.price));

  // ---- Validation ----
  const validate = () => {
    const errs = {};
    if (!form.category_name.trim()) errs.category_name = 'Nama kategori wajib diisi.';
    if (!form.quota || Number(form.quota) <= 0) errs.quota = 'Kuota harus lebih dari 0.';
    if (form.price === '' || Number(form.price) < 0) errs.price = 'Harga harus 0 atau lebih.';
    if (!form.tevent_id) errs.tevent_id = 'Event wajib dipilih.';
    return errs;
  };

  // ---- Create ----
  const openCreate = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setShowCreate(true);
  };

  const handleCreate = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    // TODO (TK04): Ganti dengan POST ke API
    const newCat = {
      category_id: generateId('tc'),
      category_name: form.category_name,
      quota: Number(form.quota),
      price: Number(form.price),
      tevent_id: form.tevent_id,
    };
    setCategories(prev => [newCat, ...prev]);
    setShowCreate(false);
    showToast(`Kategori "${form.category_name}" berhasil ditambahkan!`);
  };

  // ---- Update ----
  const openEdit = (cat) => {
    setSelected(cat);
    setForm({ category_name: cat.category_name, quota: String(cat.quota), price: String(cat.price), tevent_id: cat.tevent_id });
    setErrors({});
    setShowEdit(true);
  };

  const handleUpdate = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    // TODO (TK04): Ganti dengan PUT ke API
    setCategories(prev => prev.map(c => c.category_id === selected.category_id
      ? { ...c, category_name: form.category_name, quota: Number(form.quota), price: Number(form.price), tevent_id: form.tevent_id }
      : c
    ));
    setShowEdit(false);
    showToast(`Kategori "${form.category_name}" berhasil diperbarui!`);
  };

  // ---- Delete ----
  const openDelete = (cat) => { setSelected(cat); setShowDelete(true); };

  const handleDelete = () => {
    // TODO (TK04): Ganti dengan DELETE ke API
    setCategories(prev => prev.filter(c => c.category_id !== selected.category_id));
    showToast(`Kategori "${selected.category_name}" berhasil dihapus.`, 'error');
  };

  const getEventTitle = (id) => events.find(e => e.event_id === id)?.event_title || id;

  return (
    <div className="page-wrapper">
      <div className="page-container">

        {/* Header */}
        <div className="page-header">
          <div className="page-header-info">
            <h1>Kategori Tiket</h1>
            <p>Kelola kategori dan harga tiket per acara</p>
          </div>
          {canManage && (
            <button className="btn btn-primary" onClick={openCreate}>
              + Tambah Kategori
            </button>
          )}
        </div>

        {/* Stats */}
        <div className="stat-grid">
          <div className="stat-card">
            <div className="stat-label">Total Kategori</div>
            <div className="stat-value">{categories.length}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Total Kuota</div>
            <div className="stat-value">{totalQuota.toLocaleString('id-ID')}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Harga Tertinggi</div>
            <div className="stat-value" style={{ fontSize: '18px' }}>{formatRupiah(maxPrice)}</div>
          </div>
        </div>

        {/* Toolbar */}
        <div className="toolbar">
          <div className="search-input-wrapper">
            <span className="search-icon">⌕</span>
            <input
              type="text"
              placeholder="Cari kategori..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <select
            className="form-select"
            style={{ width: 'auto', minWidth: 160 }}
            value={filterEvent}
            onChange={e => setFilterEvent(e.target.value)}
          >
            <option value="">Semua Acara</option>
            {events.map(ev => (
              <option key={ev.event_id} value={ev.event_id}>{ev.event_title}</option>
            ))}
          </select>
        </div>

        <div className="result-count">{sortedFiltered.length} kategori ditemukan</div>

        {/* Table */}
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Kategori</th>
                <th>Acara</th>
                <th style={{ textAlign: 'right' }}>Harga</th>
                <th style={{ textAlign: 'right' }}>Kuota</th>
                {canManage && <th style={{ width: 90, textAlign: 'center' }}>Aksi</th>}
              </tr>
            </thead>
            <tbody>
              {sortedFiltered.length === 0 ? (
                <tr>
                  <td colSpan={canManage ? 5 : 4}>
                    <div className="empty-state">
                      <div className="empty-icon">🎟</div>
                      <p>Tidak ada kategori tiket ditemukan.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                sortedFiltered.map(cat => (
                  <tr key={cat.category_id}>
                    <td>
                      <span className="cat-badge">{cat.category_name}</span>
                    </td>
                    <td>
                      <span className="event-name-cell">{getEventTitle(cat.tevent_id)}</span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <span className="price-cell">{formatRupiah(cat.price)}</span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <span style={{ color: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)' }}>
                        {cat.quota.toLocaleString('id-ID')} tiket
                      </span>
                    </td>
                    {canManage && (
                      <td>
                        <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
                          <button className="action-btn edit" title="Edit" onClick={() => openEdit(cat)}>✎</button>
                          <button className="action-btn delete" title="Hapus" onClick={() => openDelete(cat)}>⊘</button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ---- Create Modal ---- */}
      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Tambah Kategori Baru">
        <CategoryForm form={form} setForm={setForm} errors={errors} events={events} />
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={() => setShowCreate(false)}>Batal</button>
          <button className="btn btn-primary" onClick={handleCreate}>Tambah</button>
        </div>
      </Modal>

      {/* ---- Edit Modal ---- */}
      <Modal isOpen={showEdit} onClose={() => setShowEdit(false)} title="Edit Kategori">
        <CategoryForm form={form} setForm={setForm} errors={errors} events={events} />
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={() => setShowEdit(false)}>Batal</button>
          <button className="btn btn-primary" onClick={handleUpdate}>Simpan</button>
        </div>
      </Modal>

      {/* ---- Delete Confirm ---- */}
      <ConfirmDialog
        isOpen={showDelete}
        onClose={() => setShowDelete(false)}
        onConfirm={handleDelete}
        title="Hapus Kategori Tiket"
        message={`Apakah Anda yakin ingin menghapus kategori "${selected?.category_name}"? Tindakan ini tidak dapat dibatalkan.`}
        confirmLabel="Hapus"
      />
    </div>
  );
}

// ---- Sub-component: Form ----
function CategoryForm({ form, setForm, errors, events }) {
  return (
    <>
      <div className="form-group">
        <label className="form-label">Acara <span style={{ color: 'var(--color-red)' }}>*</span></label>
        <select
          className={`form-select ${errors.tevent_id ? 'input-error' : ''}`}
          value={form.tevent_id}
          onChange={e => setForm(f => ({ ...f, tevent_id: e.target.value }))}
        >
          <option value="">— Pilih Acara —</option>
          {events.map(ev => (
            <option key={ev.event_id} value={ev.event_id}>{ev.event_title}</option>
          ))}
        </select>
        {errors.tevent_id && <div className="form-error">{errors.tevent_id}</div>}
      </div>

      <div className="form-group">
        <label className="form-label">Nama Kategori <span style={{ color: 'var(--color-red)' }}>*</span></label>
        <input
          className={`form-input ${errors.category_name ? 'input-error' : ''}`}
          placeholder="cth. WVIP"
          value={form.category_name}
          onChange={e => setForm(f => ({ ...f, category_name: e.target.value }))}
        />
        {errors.category_name && <div className="form-error">{errors.category_name}</div>}
      </div>

      <div className="form-row">
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label">Harga (Rp) <span style={{ color: 'var(--color-red)' }}>*</span></label>
          <input
            className={`form-input ${errors.price ? 'input-error' : ''}`}
            type="number"
            min="0"
            placeholder="750000"
            value={form.price}
            onChange={e => setForm(f => ({ ...f, price: e.target.value }))}
          />
          {errors.price && <div className="form-error">{errors.price}</div>}
        </div>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label">Kuota <span style={{ color: 'var(--color-red)' }}>*</span></label>
          <input
            className={`form-input ${errors.quota ? 'input-error' : ''}`}
            type="number"
            min="1"
            placeholder="100"
            value={form.quota}
            onChange={e => setForm(f => ({ ...f, quota: e.target.value }))}
          />
          {errors.quota && <div className="form-error">{errors.quota}</div>}
        </div>
      </div>
    </>
  );
}
