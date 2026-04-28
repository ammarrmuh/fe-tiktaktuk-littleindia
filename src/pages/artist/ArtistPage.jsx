import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { artists as initialArtists } from '../../data/mockData';
import Modal from '../../components/shared/Modal';
import ConfirmDialog from '../../components/shared/ConfirmDialog';
import { useToast } from '../../components/shared/Toast';
import { generateId, getInitials } from '../../utils/helpers';
import './ArtistPage.css';

const GENRE_COLORS = {
  'Indie Folk': '#6ee7b7',
  'Indie Pop': '#93c5fd',
  'Pop': '#f9a8d4',
  'Folk': '#fde68a',
  'Singer-Songwriter': '#c4b5fd',
  'R&B Pop': '#fca5a5',
  'Soul Pop': '#a5f3fc',
  'Jazz': '#fbcfe8',
};

const getGenreColor = (genre) => GENRE_COLORS[genre] || 'var(--color-accent)';

const EMPTY_FORM = { name: '', genre: '' };

export default function ArtistPage() {
  const { isAdmin } = useAuth();
  const { showToast } = useToast();

  // TODO (TK04): Ganti useState ini dengan API call ke backend
  const [artists, setArtists] = useState(initialArtists);
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState('table'); // 'table' | 'list'

  // Modal states
  const [showCreate, setShowCreate] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [selectedArtist, setSelectedArtist] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  // ---- Filtering ----
  const filtered = artists.filter(a =>
    a.name.toLowerCase().includes(search.toLowerCase()) ||
    (a.genre || '').toLowerCase().includes(search.toLowerCase())
  );

  // ---- Validation ----
  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Nama artis wajib diisi.';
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
    const newArtist = { artist_id: generateId('a'), ...form };
    setArtists(prev => [newArtist, ...prev]);
    setShowCreate(false);
    showToast(`Artis "${form.name}" berhasil ditambahkan!`);
  };

  // ---- Update ----
  const openEdit = (artist) => {
    setSelectedArtist(artist);
    setForm({ name: artist.name, genre: artist.genre || '' });
    setErrors({});
    setShowEdit(true);
  };

  const handleUpdate = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    // TODO (TK04): Ganti dengan PUT ke API
    setArtists(prev => prev.map(a => a.artist_id === selectedArtist.artist_id ? { ...a, ...form } : a));
    setShowEdit(false);
    showToast(`Artis "${form.name}" berhasil diperbarui!`);
  };

  // ---- Delete ----
  const openDelete = (artist) => {
    setSelectedArtist(artist);
    setShowDelete(true);
  };

  const handleDelete = () => {
    // TODO (TK04): Ganti dengan DELETE ke API
    setArtists(prev => prev.filter(a => a.artist_id !== selectedArtist.artist_id));
    showToast(`Artis "${selectedArtist.name}" berhasil dihapus.`, 'error');
  };

  // ---- Stats ----
  const totalGenres = new Set(artists.map(a => a.genre).filter(Boolean)).size;

  return (
    <div className="page-wrapper">
      <div className="page-container">

        {/* Header */}
        <div className="page-header">
          <div className="page-header-info">
            <h1>Daftar Artis</h1>
            <p>Kelola artis yang ada di platform TikTakTuk</p>
          </div>
          {isAdmin && (
            <button className="btn btn-primary" onClick={openCreate}>
              + Tambah Artis
            </button>
          )}
        </div>

        {/* Stats */}
        <div className="stat-grid">
          <div className="stat-card">
            <div className="stat-label">Total Artis</div>
            <div className="stat-value">{artists.length}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Genre</div>
            <div className="stat-value">{totalGenres}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Tampil di Event</div>
            <div className="stat-value">{artists.length}</div>
          </div>
        </div>

        {/* Toolbar */}
        <div className="toolbar">
          <div className="search-input-wrapper">
            <span className="search-icon">⌕</span>
            <input
              type="text"
              placeholder="Cari nama atau genre..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="view-toggle">
            <button className={`btn btn-ghost btn-sm ${viewMode === 'table' ? 'active' : ''}`} onClick={() => setViewMode('table')}>Tabel</button>
            <button className={`btn btn-ghost btn-sm ${viewMode === 'list' ? 'active' : ''}`} onClick={() => setViewMode('list')}>Daftar</button>
          </div>
        </div>

        <div className="result-count">{filtered.length} artis ditemukan</div>

        {/* Table view */}
        {viewMode === 'table' && (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Artis</th>
                  <th>Genre</th>
                  {isAdmin && <th style={{ width: 90, textAlign: 'center' }}>Aksi</th>}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={isAdmin ? 3 : 2}>
                      <div className="empty-state">
                        <div className="empty-icon">🎵</div>
                        <p>Tidak ada artis ditemukan.</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filtered.map(artist => (
                    <tr key={artist.artist_id}>
                      <td>
                        <div className="artist-row">
                          <div
                            className="artist-avatar"
                            style={{
                              background: getGenreColor(artist.genre) + '22',
                              color: getGenreColor(artist.genre),
                              border: `1.5px solid ${getGenreColor(artist.genre)}44`,
                            }}
                          >
                            {getInitials(artist.name)}
                          </div>
                          <span className="artist-name">{artist.name}</span>
                        </div>
                      </td>
                      <td>
                        {artist.genre ? (
                          <span className="genre-tag" style={{ color: getGenreColor(artist.genre), background: getGenreColor(artist.genre) + '18', border: `1px solid ${getGenreColor(artist.genre)}44` }}>
                            {artist.genre}
                          </span>
                        ) : <span style={{ color: 'var(--color-text-faint)' }}>—</span>}
                      </td>
                      {isAdmin && (
                        <td>
                          <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
                            <button className="action-btn edit" title="Edit" onClick={() => openEdit(artist)}>✎</button>
                            <button className="action-btn delete" title="Hapus" onClick={() => openDelete(artist)}>⊘</button>
                          </div>
                        </td>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* List / card view */}
        {viewMode === 'list' && (
          <div className="artist-card-grid">
            {filtered.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🎵</div>
                <p>Tidak ada artis ditemukan.</p>
              </div>
            ) : (
              filtered.map(artist => (
                <div key={artist.artist_id} className="artist-card">
                  <div
                    className="artist-card-avatar"
                    style={{
                      background: getGenreColor(artist.genre) + '22',
                      color: getGenreColor(artist.genre),
                      border: `2px solid ${getGenreColor(artist.genre)}44`,
                    }}
                  >
                    {getInitials(artist.name)}
                  </div>
                  <div className="artist-card-info">
                    <div className="artist-card-name">{artist.name}</div>
                    {artist.genre && (
                      <span className="genre-tag" style={{ color: getGenreColor(artist.genre), background: getGenreColor(artist.genre) + '18', border: `1px solid ${getGenreColor(artist.genre)}44` }}>
                        {artist.genre}
                      </span>
                    )}
                  </div>
                  {isAdmin && (
                    <div className="artist-card-actions">
                      <button className="action-btn edit" title="Edit" onClick={() => openEdit(artist)}>✎</button>
                      <button className="action-btn delete" title="Hapus" onClick={() => openDelete(artist)}>⊘</button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* ---- Create Modal ---- */}
      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Tambah Artis Baru">
        <ArtistForm form={form} setForm={setForm} errors={errors} />
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={() => setShowCreate(false)}>Batal</button>
          <button className="btn btn-primary" onClick={handleCreate}>Tambah Artis</button>
        </div>
      </Modal>

      {/* ---- Edit Modal ---- */}
      <Modal isOpen={showEdit} onClose={() => setShowEdit(false)} title="Edit Artis">
        <ArtistForm form={form} setForm={setForm} errors={errors} />
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={() => setShowEdit(false)}>Batal</button>
          <button className="btn btn-primary" onClick={handleUpdate}>Simpan Perubahan</button>
        </div>
      </Modal>

      {/* ---- Delete Confirm ---- */}
      <ConfirmDialog
        isOpen={showDelete}
        onClose={() => setShowDelete(false)}
        onConfirm={handleDelete}
        title="Hapus Artis"
        message={`Apakah Anda yakin ingin menghapus artis "${selectedArtist?.name}"? Tindakan ini tidak dapat dibatalkan.`}
        confirmLabel="Hapus"
      />
    </div>
  );
}

// ---- Sub-component: Form fields ----
function ArtistForm({ form, setForm, errors }) {
  return (
    <>
      <div className="form-group">
        <label className="form-label">Nama Artis <span style={{ color: 'var(--color-red)' }}>*</span></label>
        <input
          className={`form-input ${errors.name ? 'input-error' : ''}`}
          placeholder="cth. Fourtwnty"
          value={form.name}
          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
        />
        {errors.name && <div className="form-error">{errors.name}</div>}
      </div>
      <div className="form-group">
        <label className="form-label">Genre <span style={{ color: 'var(--color-text-faint)' }}>(opsional)</span></label>
        <input
          className="form-input"
          placeholder="cth. Indie Folk"
          value={form.genre}
          onChange={e => setForm(f => ({ ...f, genre: e.target.value }))}
        />
      </div>
    </>
  );
}
