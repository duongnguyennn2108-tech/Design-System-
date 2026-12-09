import { useState } from 'react';
import { Icon, icons } from './Icon';

export function IconGallery() {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState('');
  const names = Object.keys(icons).filter((n) => n.toLowerCase().includes(query.toLowerCase()));

  const copy = (name: string) => {
    navigator.clipboard?.writeText('<Icon name="' + name + '" />');
    setCopied(name);
  };

  return (
    <div style={{ fontFamily: 'inherit', color: '#111827' }}>
      <input
        aria-label="Search icons"
        placeholder="Search icons..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ width: '100%', boxSizing: 'border-box', padding: 10, borderRadius: 8, border: '1px solid #d1d5db', marginBottom: 16 }}
      />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: 12 }}>
        {names.map((name) => (
          <button
            key={name}
            onClick={() => copy(name)}
            style={{ display: 'grid', justifyItems: 'center', gap: 8, padding: 16, border: '1px solid #e5e7eb', borderRadius: 10, background: '#fff', color: '#111827', cursor: 'pointer' }}
          >
            <Icon name={name} />
            <span style={{ fontSize: 12 }}>{copied === name ? 'Copied!' : name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
