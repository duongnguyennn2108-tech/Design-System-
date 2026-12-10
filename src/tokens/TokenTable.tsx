const checker = 'repeating-conic-gradient(#e5e7eb 0% 25%, #fff 0% 50%) 0 0 / 10px 10px';
const line = '1px solid #e5e7eb';
const cell = { padding: '12px 10px', borderTop: line, textAlign: 'left' as const, verticalAlign: 'middle' as const };
const head = { ...cell, borderTop: 'none' };
const mono = { fontFamily: 'monospace', fontSize: 12 };

const GROUPS: string[] = ["light-gray","dark-gray","primary","purple","pink","secondary","error","warning","success","eerie-black","base"];
// Ten nhom hien thi bang tieng Viet; ten token van giu nguyen
const LABELS: Record<string, string> = {
  'light-gray': 'Xám nhạt', 'dark-gray': 'Xám đậm', primary: 'Màu chính', purple: 'Tím', pink: 'Hồng',
  secondary: 'Màu phụ', error: 'Lỗi', warning: 'Cảnh báo', success: 'Thành công', 'eerie-black': 'Đen tuyền', base: 'Cơ bản',
};
const groupOf = (n: string) => {
  const g = GROUPS.find((g) => n.startsWith('--' + g + '-'));
  return g ? LABELS[g] : n.replace(/-/g, ' ');
};

export function TokenTable({ css }: { css: string }) {
  const tokens = [...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].filter(([, n]) => !n.includes('-transparent-')).map(
    ([, name, value]) => ({ name, value }),
  );
  const groups = [...new Set(tokens.map((t) => groupOf(t.name)))];

  return (
    <div style={{ background: '#f7f7f7', padding: 24, borderRadius: 8, color: '#111827', fontFamily: 'inherit', fontSize: 14 }}>
      {groups.map((group) => {
        const rows = tokens.filter((t) => groupOf(t.name) === group);
        return (
          <section key={group}>
            <p style={{ margin: '0 0 12px' }}>
              <strong>{group}</strong>
              <span style={{ marginLeft: 8, color: '#6b7280' }}>{rows.length}</span>
            </p>
            <div style={{ background: '#fff', borderRadius: 10, overflow: 'hidden', marginBottom: 24 }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    <th style={head}>Tên</th>
                    <th style={head}>Giá trị</th>
                    <th style={{ ...head, textAlign: 'right' }}>Xem trước</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(({ name, value }) => (
                    <tr key={name}>
                      <td style={cell}>
                        <code style={{ ...mono, background: '#f7f7f7', padding: '4px 6px', borderRadius: 4 }}>{name}</code>
                      </td>
                      <td style={{ ...cell, ...mono }}>{value}</td>
                      <td style={cell}>
                        <div style={{ width: 36, height: 36, marginLeft: 'auto', borderRadius: 6, overflow: 'hidden', border: line, background: checker }}>
                          <div style={{ width: '100%', height: '100%', background: value }} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        );
      })}
    </div>
  );
}
