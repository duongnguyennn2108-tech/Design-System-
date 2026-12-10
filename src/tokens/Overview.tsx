const blue = '#116dff';
const light = '#cfe0ff';
const dot = (c: string) => <span style={{ width: 16, height: 16, borderRadius: '50%', background: c, marginLeft: -4 }} />;
const bar = (w: number) => <span style={{ display: 'block', width: w, height: 4, borderRadius: 2, background: light, margin: 3 }} />;

// Them href khi trang da co; the chua co href se hien "Sắp ra mắt"
const items = [
  {
    title: 'Màu sắc',
    slug: 'colors',
    text: 'Toàn bộ token màu của theme đang chọn, kèm giá trị.',
    href: './?path=/docs/nền-tảng-màu-sắc-tất-cả-màu--docs',
    icon: <>{dot(blue)}{dot('#84b1ff')}{dot(light)}</>,
  },
  { title: 'Icon theo theme', slug: 'icon-theming', text: 'Một icon thay đổi hình dạng thế nào giữa các theme.', icon: <>&#9825; &#9825; &#9829;</> },
  { title: 'Biểu tượng', slug: 'icons', href: './?path=/docs/nền-tảng-biểu-tượng--docs', text: 'Toàn bộ thư viện icon, tìm kiếm được, kèm cách import.', icon: <>&#9733; + &#10003;</> },
  { title: 'Hình minh hoạ', slug: 'illustrations', text: 'Hình tĩnh và động cho trạng thái trống và màn hướng dẫn.', icon: <>&#9650;&#9650;</> },
  { title: 'Cơ bản về token và theme', slug: 'tokens-and-theming-basics', text: 'Cách token nền tảng, ngữ nghĩa và component truyền tải một theme.', icon: <span>{bar(32)}{bar(22)}</span> },
];

// anh trong src/assets/overview, ten file = ten the (vi du: icon-theming.png)
const images = import.meta.glob('../assets/overview/*.{png,jpg,jpeg,svg,webp}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const imageOf = (slug: string) => {
  const key = slug;
  return Object.entries(images).find(([p]) => p.split('/').pop()?.replace(/\.\w+$/, '').toLowerCase() === key)?.[1];
};

export function Overview() {
  return (
    <div style={{ fontFamily: 'inherit', color: '#111827' }}>
      <h1 style={{ margin: 0, fontSize: 20, fontWeight: 600 }}>Nền tảng</h1>
      <p style={{ margin: '4px 0 8px', fontSize: 12 }}>Do nhóm UX duy trì &#183; Cập nhật lần cuối 2026-12-08</p>
      <p style={{ margin: '0 0 24px', fontSize: 14 }}>Những khối nền tảng mà mọi component dùng chung: token, màu sắc, icon và hình minh hoạ.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: 12 }}>
        {items.map(({ title, slug, text, href, icon }) => {
          const Card = href ? 'a' : 'div';
          return (
            <Card
              key={title}
              {...(href ? { href, target: '_top' } : {})}
              style={{ display: 'flex', gap: 16, padding: 12, border: '1px solid #e5e7eb', borderRadius: 10, background: '#fff', color: 'inherit', textDecoration: 'none' }}
            >
              <div style={{ width: 100, height: 62, flexShrink: 0, borderRadius: 8, overflow: 'hidden', background: '#e8ecf8', display: 'grid', placeItems: 'center' }}>
                {imageOf(slug) ? (
                  <img src={imageOf(slug)} alt="" style={{ width: 100, height: 62, objectFit: 'cover' }} />
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minWidth: 46, height: 30, padding: '0 6px', borderRadius: 4, background: '#fff', color: blue }}>
                    {icon}
                  </div>
                )}
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 6 }}>{title}</div>
                <div style={{ fontSize: 13, color: '#374151' }}>{text}</div>
                {!href && <div style={{ fontSize: 11, color: '#6b7280', marginTop: 4 }}>Sắp ra mắt</div>}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}