// ===== SUA MA MAU O DAY (khong co dau #) =====
// 1 ma: tu tao 10 sac do | 10 ma: dung theo thu tu 100 -> 950
const COLORS = {
  Light_Gray: 'E5E5E5',
  Dark_Gray: '525252',
  Primary: ['F2F9FF', 'E5F4FF', 'BDE3FF', '80CAFF', '007BE5', '0768CF', '034AC1', '093077', '0D193F', '1C2A4F'],
  Purple: '7C3AED',
  Pink: 'DB2777',
  Secondary: '64748B',
  Error: ['FEF2F2', 'FEE2E2', 'FECACA', 'FCA5A5', 'F87171', 'EF4444', 'DC2626', 'B91C1C', '991B1B', '7F1D1D'],
  Warning: 'D97706',
  Success: '16A34A',
  Eerie_Black: '1B1B1B',
  Base: { 'pure-white': 'FFFFFF', ink: '000000' },
};
// ===== KHONG CAN SUA PHAN DUOI =====

const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, 'src/tokens');
const backup = path.join(__dirname, 'tokens-backup-' + Date.now());
fs.mkdirSync(dir, { recursive: true });
fs.cpSync(dir, backup, { recursive: true });
const write = (file, text) => {
  fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
  fs.writeFileSync(path.join(dir, file), text);
};

const rgb = (h) => [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (h, to, p) => rgb(h).map((v) => Math.round(v + (to - v) * p).toString(16).padStart(2, '0')).join('').toUpperCase();
const scale = (m) => [
  mix(m, 255, 0.95), mix(m, 255, 0.9), mix(m, 255, 0.75), mix(m, 255, 0.5), mix(m, 255, 0.2),
  m, mix(m, 0, 0.15), mix(m, 0, 0.35), mix(m, 0, 0.55), mix(m, 0, 0.7),
];
const steps = [100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

const entriesOf = (v) => typeof v === 'string' || Array.isArray(v)
  ? (Array.isArray(v) ? v : scale(v)).map((hex, i) => [steps[i], hex])
  : Object.entries(v);

// moi nhom mau = 1 thu muc rieng
for (const [folder, value] of Object.entries(COLORS)) {
  const name = folder.toLowerCase().replace(/_/g, '-');
  const lines = entriesOf(value).flatMap(([step, hex]) => [
    '  --' + name + '-' + step + ': #' + hex + ';',
    ...[0, 5, 10, 15, 20, 25, 30, 40, 50, 70].map((a) =>
      '  --' + name + '-' + step + '-transparent-' + a + ': rgba(' + rgb(hex).join(', ') + ', ' + a / 100 + ');'),
  ]);
  write('Color_Base/' + folder + '/' + folder + '.css', ':root {\n' + lines.join('\n') + '\n}\n');
}

write('Color_Base/base.css', Object.keys(COLORS).map((f) => "@import './" + f + '/' + f + ".css';\n").join(''));
write('Color_Base/semantic.css', String.raw`:root {
  --color-primary: var(--primary-600);
  --color-danger: var(--error-600);
  --color-bg: var(--base-100);
  --color-text: var(--eerie-black-600);
}
[data-theme='dark'] {
  --color-bg: var(--eerie-black-600);
  --color-text: var(--base-100);
}
`);
write('tokens.css', String.raw`@import './Color_Base/base.css';
@import './Color_Base/semantic.css';

body {
  background: var(--color-bg);
  color: var(--color-text);
}
`);
write('baseCss.ts', [
  "const files = import.meta.glob('./Color_Base/*/*.css', { query: '?raw', import: 'default', eager: true });",
  'const order = ' + JSON.stringify(Object.keys(COLORS)) + ';',
  '',
  "export default order.map((f) => files['./Color_Base/' + f + '/' + f + '.css']).join('\\n');",
  '',
].join('\n'));
write('TokenTable.tsx', String.raw`const checker = 'repeating-conic-gradient(#e5e7eb 0% 25%, #fff 0% 50%) 0 0 / 10px 10px';
const line = '1px solid #e5e7eb';
const cell = { padding: '12px 10px', borderTop: line, textAlign: 'left' as const, verticalAlign: 'middle' as const };
const head = { ...cell, borderTop: 'none' };
const mono = { fontFamily: 'monospace', fontSize: 12 };

const GROUPS: string[] = __GROUPS__;
const groupOf = (n: string) => (GROUPS.find((g) => n.startsWith('--' + g + '-')) ?? n).replace(/-/g, ' ');

export function TokenTable({ css }: { css: string }) {
  const tokens = [...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].filter(([, n]) => !n.includes('-transparent-')).map(
    ([, name, value]) => ({ name, value }),
  );
  const groups = [...new Set(tokens.map((t) => groupOf(t.name)))];

  return (
    <div style={{ background: '#f7f7f7', padding: 24, borderRadius: 8, color: '#111827', fontFamily: 'system-ui, sans-serif', fontSize: 14 }}>
      {groups.map((group) => {
        const rows = tokens.filter((t) => groupOf(t.name) === group);
        return (
          <section key={group}>
            <p style={{ margin: '0 0 12px' }}>
              <strong style={{ textTransform: 'capitalize' }}>{group}</strong>
              <span style={{ marginLeft: 8, color: '#6b7280' }}>{rows.length}</span>
            </p>
            <div style={{ background: '#fff', borderRadius: 10, overflow: 'hidden', marginBottom: 24 }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    <th style={head}>Name</th>
                    <th style={head}>Value</th>
                    <th style={{ ...head, textAlign: 'right' }}>Preview</th>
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
`);

// ===== TACH TRANG TRONG SIDEBAR =====
const page = (title, tableImport, cssImport) => [
  "import { Meta, Unstyled } from '@storybook/addon-docs/blocks';",
  "import { TokenTable } from '" + tableImport + "';",
  "import css from '" + cssImport + "';",
  '',
  '<Meta title="Foundations/Colors/' + title + '" />',
  '',
  '# ' + title,
  '',
  '<Unstyled>',
  '  <TokenTable css={css} />',
  '</Unstyled>',
  '',
].join('\n');

write('Colors.mdx', page('All Colors', './TokenTable', './baseCss'));
// so 01, 02... o dau ten file de sidebar giu dung thu tu
fs.rmSync(path.join(dir, 'pages'), { recursive: true, force: true });
Object.keys(COLORS).forEach((folder, i) => {
  write('pages/' + String(i + 1).padStart(2, '0') + '_' + folder + '.mdx',
    page(folder.replace(/_/g, ' '), '../TokenTable', '../Color_Base/' + folder + '/' + folder + '.css?raw'));
});

console.log('XONG: ' + Object.keys(COLORS).length + ' nhom mau, da tach trang');
// ===== TEN MAU TU DAT =====
const edit = (name, from, to) => write(name, fs.readFileSync(path.join(dir, name), 'utf8').replace(from, to));
edit('TokenTable.tsx', '__GROUPS__', JSON.stringify(Object.keys(COLORS).map((f) => f.toLowerCase().replace(/_/g, '-'))));
// mau dau tien trong Base la mau nen sang
edit('Color_Base/semantic.css', /var\(--base-[\w-]+\)/g, 'var(--base-' + Object.keys(COLORS.Base)[0] + ')');
