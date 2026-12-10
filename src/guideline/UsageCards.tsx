type Kind = 'do' | 'dont';

const styles: Record<Kind, { label: string; icon: string; color: string; bg: string }> = {
  do: { label: 'Khi nào dùng', icon: '✓', color: 'var(--success-600)', bg: 'var(--success-100)' },
  dont: { label: 'Khi nào không dùng', icon: '✕', color: 'var(--error-600)', bg: 'var(--error-100)' },
};

function UsageCard({ kind, items }: { kind: Kind; items: string[] }) {
  const s = styles[kind];
  return (
    <div style={{ border: '1px solid #e5e7eb', borderTop: `4px solid ${s.color}`, borderRadius: 10, background: '#fff', padding: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <span style={{ display: 'grid', placeItems: 'center', width: 24, height: 24, borderRadius: '50%', background: s.bg, color: s.color, fontWeight: 600, fontSize: 14 }}>
          {s.icon}
        </span>
        <span style={{ fontSize: 16, fontWeight: 600, color: '#111827' }}>{s.label}</span>
      </div>
      <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 8, fontSize: 14, fontWeight: 400, color: '#374151' }}>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

// Hai the "Khi nao dung" va "Khi nao khong dung" dat canh nhau
export function UsageCards({ dos, donts }: { dos: string[]; donts: string[] }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16, margin: '16px 0 24px' }}>
      <UsageCard kind="do" items={dos} />
      <UsageCard kind="dont" items={donts} />
    </div>
  );
}
