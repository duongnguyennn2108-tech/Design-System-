const blue = '#116dff';
const light = '#cfe0ff';
const dot = (c: string) => <span style={{ width: 16, height: 16, borderRadius: '50%', background: c, marginLeft: -4 }} />;
const bar = (w: number) => <span style={{ display: 'block', width: w, height: 4, borderRadius: 2, background: light, margin: 3 }} />;

// Them href khi trang da co; the chua co href se hien "Coming soon"
const items = [
  {
    title: 'Colors',
    text: 'Every color token of the selected theme, with its value.',
    href: './?path=/docs/foundations-colors-all-colors--docs',
    icon: <>{dot(blue)}{dot('#84b1ff')}{dot(light)}</>,
  },
  { title: 'Icon Theming', text: 'How one icon changes shape across themes.', icon: <>&#9825; &#9825; &#9829;</> },
  { title: 'Icons', href: './?path=/docs/foundations-icons--docs', text: 'The full icon library, searchable, with each import.', icon: <>&#9733; + &#10003;</> },
  { title: 'Illustrations', text: 'Static and animated art for empty states and onboarding.', icon: <>&#9650;&#9650;</> },
  { title: 'Tokens and Theming Basics', text: 'How foundation, semantic and component tokens carry a theme.', icon: <span>{bar(32)}{bar(22)}</span> },
];

// anh trong src/assets/overview, ten file = ten the (vi du: icon-theming.png)
const images = import.meta.glob('../assets/overview/*.{png,jpg,jpeg,svg,webp}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const imageOf = (title: string) => {
  const key = title.toLowerCase().replace(/ /g, '-');
  return Object.entries(images).find(([p]) => p.split('/').pop()?.replace(/\.\w+$/, '').toLowerCase() === key)?.[1];
};

export function Overview() {
  return (
    <div style={{ fontFamily: 'inherit', color: '#111827' }}>
      <h1 style={{ margin: 0, fontSize: 30, fontWeight: 500 }}>Foundations</h1>
      <p style={{ margin: '4px 0 8px', fontSize: 12 }}>Maintained by UX &#183; Last updated 2026-12-08</p>
      <p style={{ margin: '0 0 24px', fontSize: 14 }}>The building blocks every component shares: tokens, colors, icons and illustrations.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: 12 }}>
        {items.map(({ title, text, href, icon }) => {
          const Card = href ? 'a' : 'div';
          return (
            <Card
              key={title}
              {...(href ? { href, target: '_top' } : {})}
              style={{ display: 'flex', gap: 16, padding: 12, border: '1px solid #e5e7eb', borderRadius: 10, background: '#fff', color: 'inherit', textDecoration: 'none' }}
            >
              <div style={{ width: 100, height: 62, flexShrink: 0, borderRadius: 8, overflow: 'hidden', background: '#e8ecf8', display: 'grid', placeItems: 'center' }}>
                {imageOf(title) ? (
                  <img src={imageOf(title)} alt="" style={{ width: 100, height: 62, objectFit: 'cover' }} />
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minWidth: 46, height: 30, padding: '0 6px', borderRadius: 4, background: '#fff', color: blue }}>
                    {icon}
                  </div>
                )}
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 6 }}>{title}</div>
                <div style={{ fontSize: 13, color: '#374151' }}>{text}</div>
                {!href && <div style={{ fontSize: 11, color: '#6b7280', marginTop: 4 }}>Coming soon</div>}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}