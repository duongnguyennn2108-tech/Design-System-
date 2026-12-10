export type Card = { title: string; text: string; href?: string };

export function GuideCards({ title, intro, cards }: { title: string; intro: string; cards: Card[] }) {
  return (
    <div style={{ fontFamily: 'inherit', color: '#111827' }}>
      <h1 style={{ margin: 0, fontSize: 20, fontWeight: 600 }}>{title}</h1>
      <p style={{ margin: '8px 0 24px', fontSize: 14, fontWeight: 400 }}>{intro}</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 12 }}>
        {cards.map(({ title, text, href }) => {
          const Tag = href ? 'a' : 'div';
          return (
            <Tag
              key={title}
              {...(href ? { href, target: '_top' } : {})}
              style={{ padding: 16, border: '1px solid #e5e7eb', borderRadius: 10, background: '#fff', color: 'inherit', textDecoration: 'none' }}
            >
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 6 }}>{title}</div>
              <div style={{ fontSize: 13, color: '#374151' }}>{text}</div>
              {!href && <div style={{ fontSize: 11, color: '#6b7280', marginTop: 6 }}>Sắp ra mắt</div>}
            </Tag>
          );
        })}
      </div>
    </div>
  );
}