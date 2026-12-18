import React from 'react';
import { Label, type LabelStyle } from './content';
import { Button, SegmentedControl, Toggle } from './controls';
import './hig.css';

const SYSTEM: [string, string, string][] = [
  ['systemRed', '#FF3B30', '#FF453A'],
  ['systemOrange', '#FF9500', '#FF9F0A'],
  ['systemYellow', '#FFCC00', '#FFD60A'],
  ['systemGreen', '#34C759', '#30D158'],
  ['systemMint', '#00C7BE', '#63E6E2'],
  ['systemTeal', '#30B0C7', '#40C8E0'],
  ['systemCyan', '#32ADE6', '#64D2FF'],
  ['systemBlue', '#007AFF', '#0A84FF'],
  ['systemIndigo', '#5856D6', '#5E5CE6'],
  ['systemPurple', '#AF52DE', '#BF5AF2'],
  ['systemPink', '#FF2D55', '#FF375F'],
  ['systemBrown', '#A2845E', '#AC8E68'],
];
const GRAYS: [string, string, string][] = [
  ['systemGray', '#8E8E93', '#8E8E93'],
  ['systemGray2', '#AEAEB2', '#636366'],
  ['systemGray3', '#C7C7CC', '#48484A'],
  ['systemGray4', '#D1D1D6', '#3A3A3C'],
  ['systemGray5', '#E5E5EA', '#2C2C2E'],
  ['systemGray6', '#F2F2F7', '#1C1C1E'],
];

function Swatches({ colors }: { colors: [string, string, string][] }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: 12 }}>
      {colors.map(([name, light, dark]) => (
        <div key={name} style={{ borderRadius: 12, overflow: 'hidden', boxShadow: '0 0 0 0.5px rgba(0,0,0,0.12)', fontSize: 12 }}>
          <div style={{ display: 'flex', height: 56 }}>
            <div style={{ flex: 1, background: light }} title="Sáng" />
            <div style={{ flex: 1, background: dark }} title="Tối" />
          </div>
          <div style={{ padding: '6px 8px' }}>
            <strong>{name}</strong>
            <div style={{ color: 'var(--hig-label-2)' }}>
              {light} · {dark}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Bang mau he thong iOS: moi o gom mau che do sang (trai) va toi (phai). */
export function ColorPalette() {
  return (
    <div className="hig" style={{ display: 'grid', gap: 20 }}>
      <Swatches colors={SYSTEM} />
      <Swatches colors={GRAYS} />
    </div>
  );
}

const SCALE: [LabelStyle, string, string][] = [
  ['largeTitle', '34', 'Regular (đậm trên thanh điều hướng)'],
  ['title1', '28', 'Regular'],
  ['title2', '22', 'Regular'],
  ['title3', '20', 'Regular'],
  ['headline', '17', 'Semibold'],
  ['body', '17', 'Regular'],
  ['callout', '16', 'Regular'],
  ['subheadline', '15', 'Regular'],
  ['footnote', '13', 'Regular'],
  ['caption1', '12', 'Regular'],
  ['caption2', '11', 'Regular'],
];
/** Thang chu Dynamic Type mac dinh (co Large) cua iOS. */
export function TypeScale() {
  return (
    <table className="hig" style={{ borderCollapse: 'collapse', width: '100%' }}>
      <thead>
        <tr style={{ textAlign: 'left', fontSize: 12, color: 'var(--hig-label-2)' }}>
          <th>Kiểu chữ</th>
          <th>Cỡ (pt)</th>
          <th>Độ đậm</th>
          <th>Ví dụ</th>
        </tr>
      </thead>
      <tbody>
        {SCALE.map(([s, size, weight]) => (
          <tr key={s} style={{ borderTop: '0.5px solid var(--hig-separator)' }}>
            <td style={{ fontSize: 13 }}>
              <code>{s}</code>
            </td>
            <td style={{ fontSize: 13 }}>{size}</td>
            <td style={{ fontSize: 13 }}>{weight}</td>
            <td>
              <Label textStyle={s}>Thiết kế rõ ràng</Label>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** So sanh cac vat lieu: Liquid Glass va cac lop mo truyen thong. */
export function MaterialsDemo() {
  const tiles: [string, React.CSSProperties][] = [
    ['Ultra thin', { background: 'rgba(255,255,255,0.25)', backdropFilter: 'blur(8px)' }],
    ['Thin', { background: 'rgba(255,255,255,0.45)', backdropFilter: 'blur(16px)' }],
    ['Regular', { background: 'rgba(255,255,255,0.65)', backdropFilter: 'blur(24px)' }],
    ['Thick', { background: 'rgba(255,255,255,0.82)', backdropFilter: 'blur(30px)' }],
  ];
  return (
    <div className="hig hig-glass-backdrop" style={{ gridTemplateColumns: 'repeat(5, 1fr)', alignItems: 'stretch', justifyItems: 'stretch' }}>
      <div className="hig-glass" style={{ borderRadius: 20, padding: 16, minHeight: 100, fontWeight: 600 }}>
        Liquid Glass
        <div style={{ fontSize: 12, fontWeight: 400 }}>Lớp điều khiển</div>
      </div>
      {tiles.map(([n, st]) => (
        <div key={n} style={{ ...st, borderRadius: 20, padding: 16, minHeight: 100, fontWeight: 600 }}>
          {n}
          <div style={{ fontSize: 12, fontWeight: 400 }}>Lớp nội dung</div>
        </div>
      ))}
    </div>
  );
}

function MiniScreen({ dark }: { dark?: boolean }) {
  const vars = dark
    ? ({ '--hig-label': '#fff', '--hig-label-2': 'rgba(235,235,245,0.6)', '--hig-bg': '#1c1c1e', '--hig-bg-grouped': '#000', '--hig-fill-3': 'rgba(118,118,128,0.24)', '--hig-separator': 'rgba(84,84,88,0.65)', '--hig-blue': '#0a84ff', '--hig-green': '#30d158', '--hig-fill': 'rgba(120,120,128,0.36)' } as React.CSSProperties)
    : {};
  return (
    <div className="hig" style={{ ...vars, width: 300, padding: 20, borderRadius: 28, background: 'var(--hig-bg-grouped)', color: 'var(--hig-label)', display: 'grid', gap: 14 }}>
      <Label textStyle="title2">{dark ? 'Chế độ tối' : 'Chế độ sáng'}</Label>
      <SegmentedControl options={['Ngày', 'Tuần', 'Tháng']} />
      <div style={{ background: 'var(--hig-bg)', borderRadius: 10, padding: '6px 12px' }}>
        <Toggle label="Thông báo" checked />
      </div>
      <Button>Tiếp tục</Button>
    </div>
  );
}
/** Cung giao dien o che do sang va toi, dung mau ngu nghia nen tu doi. */
export function DarkModeDemo() {
  return (
    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
      <MiniScreen />
      <MiniScreen dark />
    </div>
  );
}

/** Le, vung an toan va luoi 8pt tren man hinh iPhone. */
export function LayoutDemo() {
  return (
    <div className="hig" style={{ position: 'relative', width: 300, height: 600, borderRadius: 40, background: '#fff', boxShadow: '0 0 0 10px #1c1c1e', overflow: 'hidden', fontSize: 11 }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(0,122,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,122,255,0.08) 1px, transparent 1px)', backgroundSize: '8px 8px' }} />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 54, background: 'rgba(255,59,48,0.15)', display: 'grid', placeItems: 'center' }}>Vùng an toàn trên · 54pt</div>
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 34, background: 'rgba(255,59,48,0.15)', display: 'grid', placeItems: 'center' }}>Thanh Home · 34pt</div>
      <div style={{ position: 'absolute', top: 54, bottom: 34, left: 0, width: 16, background: 'rgba(52,199,89,0.2)' }} />
      <div style={{ position: 'absolute', top: 54, bottom: 34, right: 0, width: 16, background: 'rgba(52,199,89,0.2)' }} />
      <div style={{ position: 'absolute', top: 70, left: 16, right: 16, display: 'grid', gap: 16 }}>
        <Label textStyle="largeTitle">Tiêu đề</Label>
        <div style={{ height: 44, borderRadius: 10, background: 'var(--hig-fill-3)', display: 'grid', placeItems: 'center' }}>Vùng chạm tối thiểu 44 × 44pt</div>
        <div style={{ color: 'var(--hig-label-2)' }}>Lề trái/phải 16pt (xanh lá). Lưới 8pt (xanh dương).</div>
      </div>
    </div>
  );
}
