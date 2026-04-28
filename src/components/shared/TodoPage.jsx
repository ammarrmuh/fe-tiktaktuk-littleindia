import React from 'react';

export default function TodoPage({ featureNumber, featureName, assignee = 'Partner', notes = '' }) {
  return (
    <div className="page-wrapper">
      <div className="page-container">
        <div className="todo-page">
          <div className="todo-badge">TODO — Feature {featureNumber}</div>
          <h2>{featureName}</h2>
          <p>
            Halaman ini belum diimplementasi. Akan dikerjakan oleh <strong>{assignee}</strong>.
          </p>
          {notes && (
            <p style={{ color: 'var(--color-text-faint)', fontSize: '13px', fontFamily: 'var(--font-mono)', marginTop: 8 }}>
              📝 {notes}
            </p>
          )}
          <div style={{
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
            padding: '16px 24px',
            marginTop: 16,
            textAlign: 'left',
            maxWidth: 440,
            width: '100%',
          }}>
            <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)', marginBottom: 8 }}>
              📖 Lihat README.md untuk panduan cara mengimplementasi halaman ini.
            </p>
            <p style={{ fontSize: '12px', color: 'var(--color-text-faint)', fontFamily: 'var(--font-mono)' }}>
              💡 Data dummy sudah tersedia di <code style={{ color: 'var(--color-accent)' }}>src/data/mockData.js</code>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
