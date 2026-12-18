import React, { useState, type ReactNode } from 'react';
import './hig.css';

const PALETTE = ['#ff9500', '#34c759', '#007aff', '#5856d6', '#ff2d55', '#5ac8fa', '#ffcc00', '#af52de'];
/** Anh minh hoa dang gradient (khong can file anh that). */
export const artOf = (i: number) => `linear-gradient(135deg, ${PALETTE[i % PALETTE.length]}, ${PALETTE[(i + 3) % PALETTE.length]})`;

// ---------------- Boxes ----------------
export type BoxProps = { title?: string; children: ReactNode };
export function Box({ title, children }: BoxProps) {
  return (
    <section className="hig hig-box" aria-label={title}>
      {title && <div className="hig-box__title">{title}</div>}
      {children}
    </section>
  );
}

// ---------------- Labels ----------------
export type LabelStyle = 'largeTitle' | 'title1' | 'title2' | 'title3' | 'headline' | 'body' | 'callout' | 'subheadline' | 'footnote' | 'caption1' | 'caption2';
export type LabelProps = { children: ReactNode; textStyle?: LabelStyle; color?: 'primary' | 'secondary' | 'tertiary' };
export function Label({ children, textStyle = 'body', color = 'primary' }: LabelProps) {
  const c = { primary: 'var(--hig-label)', secondary: 'var(--hig-label-2)', tertiary: 'var(--hig-label-3)' }[color];
  return (
    <span className={`hig hig-label--${textStyle}`} style={{ color: c, display: 'block' }}>
      {children}
    </span>
  );
}

// ---------------- Lists and tables ----------------
export type ListRow = { title: string; detail?: string; icon?: string; iconColor?: string; chevron?: boolean };
export type ListProps = { header?: string; footer?: string; rows: ListRow[] };
export function List({ header, footer, rows }: ListProps) {
  return (
    <div className="hig hig-list-wrap">
      {header && <div className="hig-list__header">{header}</div>}
      <ul className="hig-list">
        {rows.map((r) => (
          <li key={r.title} className={`hig-list__row${r.icon ? ' hig-list__row--icon' : ''}${r.chevron ? ' hig-list__row--button' : ''}`} tabIndex={r.chevron ? 0 : undefined}>
            {r.icon && (
              <span className="hig-list__icon" style={{ background: r.iconColor ?? 'var(--hig-blue)' }} aria-hidden>
                {r.icon}
              </span>
            )}
            <span className="hig-list__title">{r.title}</span>
            {r.detail && <span className="hig-list__detail">{r.detail}</span>}
            {r.chevron && (
              <span className="hig-list__chev" aria-hidden>
                ›
              </span>
            )}
          </li>
        ))}
      </ul>
      {footer && <div className="hig-list__header" style={{ textTransform: 'none', paddingTop: 6 }}>{footer}</div>}
    </div>
  );
}

export type TableProps = { columns: string[]; rows: (string | number)[][] };
export function Table({ columns, rows }: TableProps) {
  const [sort, setSort] = useState<{ col: number; asc: boolean }>({ col: 0, asc: true });
  const [sel, setSel] = useState<number | null>(null);
  const sorted = [...rows.map((r, i) => ({ r, i }))].sort((a, b) => {
    const x = a.r[sort.col], y = b.r[sort.col];
    return (x > y ? 1 : x < y ? -1 : 0) * (sort.asc ? 1 : -1);
  });
  return (
    <table className="hig hig-table">
      <thead>
        <tr>
          {columns.map((c, i) => (
            <th key={c} aria-sort={sort.col === i ? (sort.asc ? 'ascending' : 'descending') : 'none'} onClick={() => setSort({ col: i, asc: sort.col === i ? !sort.asc : true })}>
              {c} {sort.col === i ? (sort.asc ? '▲' : '▼') : ''}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {sorted.map(({ r, i }) => (
          <tr key={i} aria-selected={sel === i} onClick={() => setSel(i)}>
            {r.map((v, j) => (
              <td key={j}>{v}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// ---------------- Collections ----------------
export type CollectionProps = { count?: number; columns?: number; selectable?: boolean };
export function Collection({ count = 12, columns = 4, selectable = true }: CollectionProps) {
  const [sel, setSel] = useState<number[]>([]);
  return (
    <div className="hig hig-collection" role="listbox" aria-multiselectable={selectable} aria-label="Thư viện ảnh" style={{ gridTemplateColumns: `repeat(${columns}, 90px)` }}>
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          role="option"
          aria-label={`Ảnh ${i + 1}`}
          aria-selected={sel.includes(i)}
          className="hig-collection__item"
          style={{ background: artOf(i) }}
          onClick={() => selectable && setSel(sel.includes(i) ? sel.filter((x) => x !== i) : [...sel, i])}
        />
      ))}
    </div>
  );
}

// ---------------- Gauges ----------------
export type GaugeProps = { value: number; min?: number; max?: number; label?: string; unit?: string; style?: 'circular' | 'linear'; size?: number };
export function Gauge({ value, min = 0, max = 100, label = 'Pin', unit = '%', style = 'circular', size = 96 }: GaugeProps) {
  const pct = Math.min(1, Math.max(0, (value - min) / (max - min)));
  if (style === 'linear')
    return (
      <div className="hig hig-linear-gauge" role="meter" aria-valuenow={value} aria-valuemin={min} aria-valuemax={max} aria-label={label}>
        <span>
          {label}: <strong>{value}{unit}</strong>
        </span>
        <div className="hig-linear-gauge__track">
          <span className="hig-linear-gauge__dot" style={{ left: `${pct * 100}%` }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--hig-label-2)' }}>
          <span>{min}</span>
          <span>{max}</span>
        </div>
      </div>
    );
  const r = size / 2 - 8, c = 2 * Math.PI * r, arc = c * 0.75;
  return (
    <div className="hig hig-gauge" role="meter" aria-valuenow={value} aria-valuemin={min} aria-valuemax={max} aria-label={label}>
      <svg width={size} height={size} style={{ transform: 'rotate(135deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--hig-fill)" strokeWidth={8} strokeDasharray={`${arc} ${c}`} strokeLinecap="round" />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--hig-green)" strokeWidth={8} strokeDasharray={`${arc * pct} ${c}`} strokeLinecap="round" />
      </svg>
      <span className="hig-gauge__value">
        {value}
        {unit}
        <small>{label}</small>
      </span>
    </div>
  );
}

// ---------------- Progress indicators ----------------
export type ProgressProps = { value?: number; style?: 'bar' | 'spinner'; label?: string };
export function ProgressIndicator({ value, style = 'bar', label = 'Đang tải xuống' }: ProgressProps) {
  if (style === 'spinner')
    return (
      <span className="hig" role="progressbar" aria-label={label} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 15, color: 'var(--hig-label-2)' }}>
        <svg className="hig-spinner" viewBox="0 0 20 20" aria-hidden>
          {Array.from({ length: 8 }, (_, i) => (
            <rect key={i} x="9" y="1" width="2" height="5" rx="1" fill="var(--hig-gray)" opacity={0.25 + (i / 8) * 0.75} transform={`rotate(${i * 45} 10 10)`} />
          ))}
        </svg>
        {label}…
      </span>
    );
  const indeterminate = value === undefined;
  return (
    <div className="hig" style={{ display: 'grid', gap: 8, fontSize: 13 }}>
      <span>
        {label}
        {!indeterminate && ` · ${Math.round(value!)}%`}
      </span>
      <div className={`hig-progress${indeterminate ? ' hig-progress--indeterminate' : ''}`} role="progressbar" aria-label={label} aria-valuenow={indeterminate ? undefined : value} aria-valuemin={0} aria-valuemax={100}>
        <div className="hig-progress__bar" style={{ width: `${value ?? 0}%` }} />
      </div>
    </div>
  );
}

// ---------------- Rating indicators ----------------
export type RatingProps = { value?: number; max?: number; editable?: boolean; label?: string };
export function RatingIndicator({ value = 3, max = 5, editable = true, label = 'Đánh giá' }: RatingProps) {
  const [v, setV] = useState(value);
  return (
    <div className="hig hig-rating" role={editable ? 'radiogroup' : 'img'} aria-label={`${label}: ${v} trên ${max} sao`}>
      {Array.from({ length: max }, (_, i) => (
        <button key={i} type="button" role={editable ? 'radio' : undefined} aria-checked={editable ? v === i + 1 : undefined} aria-label={`${i + 1} sao`} data-off={i >= v} disabled={!editable} onClick={() => setV(i + 1)}>
          ★
        </button>
      ))}
    </div>
  );
}

// ---------------- Image views ----------------
export type ImageViewProps = { src?: string; alt: string; width?: number; height?: number; fit?: 'cover' | 'contain'; radius?: number; index?: number };
export function ImageView({ src, alt, width = 320, height = 200, fit = 'cover', radius = 12, index = 2 }: ImageViewProps) {
  return src ? (
    <img className="hig hig-image" src={src} alt={alt} style={{ width, height, objectFit: fit, borderRadius: radius }} />
  ) : (
    <div className="hig hig-image" role="img" aria-label={alt} style={{ width, height, borderRadius: radius, background: artOf(index) }} />
  );
}

// ---------------- Image wells ----------------
export type ImageWellProps = { label?: string };
export function ImageWell({ label = 'Ảnh đại diện' }: ImageWellProps) {
  const [url, setUrl] = useState<string>();
  const [drag, setDrag] = useState(false);
  const take = (f?: File) => f && f.type.startsWith('image/') && setUrl(URL.createObjectURL(f));
  return (
    <label
      className={`hig hig-imagewell${drag ? ' hig-imagewell--drag' : ''}`}
      onDragOver={(e) => {
        e.preventDefault();
        setDrag(true);
      }}
      onDragLeave={() => setDrag(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDrag(false);
        take(e.dataTransfer.files[0]);
      }}
    >
      {url ? <img src={url} alt={label} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <span>Kéo ảnh vào hoặc bấm để chọn</span>}
      <input type="file" accept="image/*" aria-label={label} style={{ display: 'none' }} onChange={(e) => take(e.target.files?.[0])} />
    </label>
  );
}

// ---------------- Lockups ----------------
export type LockupProps = { title: string; subtitle?: string; layout?: 'vertical' | 'horizontal'; index?: number; badge?: string };
export function Lockup({ title, subtitle, layout = 'vertical', index = 0, badge }: LockupProps) {
  return (
    <article className={`hig hig-lockup${layout === 'horizontal' ? ' hig-lockup--horizontal' : ''}`}>
      <div className="hig-lockup__art" style={{ background: artOf(index) }} aria-hidden>
        {badge}
      </div>
      <div>
        <div className="hig-lockup__title">{title}</div>
        {subtitle && <div className="hig-lockup__sub">{subtitle}</div>}
      </div>
    </article>
  );
}

// ---------------- Scroll views ----------------
export type ScrollViewProps = { paged?: boolean; items?: number };
export function ScrollView({ paged, items = 20 }: ScrollViewProps) {
  if (paged)
    return (
      <div className="hig hig-scroll hig-scroll--paged" tabIndex={0} aria-label="Trang ảnh">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} style={{ background: artOf(i), display: 'grid', placeItems: 'center', color: '#fff', fontSize: 28, fontWeight: 700 }}>
            Trang {i + 1}
          </div>
        ))}
      </div>
    );
  return (
    <div className="hig hig-scroll" tabIndex={0} aria-label="Nội dung cuộn">
      <ul className="hig-list" style={{ width: '100%', borderRadius: 0 }}>
        {Array.from({ length: items }, (_, i) => (
          <li key={i} className="hig-list__row">
            Dòng {i + 1}
          </li>
        ))}
      </ul>
    </div>
  );
}

// ---------------- Status bars ----------------
export type StatusBarProps = { time?: string; appearance?: 'light' | 'dark'; battery?: number };
export function StatusBar({ time = '9:41', appearance = 'light', battery = 80 }: StatusBarProps) {
  return (
    <div className={`hig hig-statusbar${appearance === 'dark' ? ' hig-statusbar--dark' : ''}`} role="status" aria-label={`${time}, pin ${battery}%`}>
      <span>{time}</span>
      <span className="hig-statusbar__icons" aria-hidden>
        <span>▂▄▆█</span>
        <span>◠</span>
        <span className="hig-battery">
          <span style={{ width: `${battery}%` }} />
        </span>
      </span>
    </div>
  );
}

// ---------------- Web views ----------------
export type WebViewProps = { url?: string; html?: string };
export function WebView({ url = 'example.com', html = '<h2 style="font-family:-apple-system,sans-serif;padding:16px">Trang web nhúng</h2><p style="font-family:-apple-system,sans-serif;padding:0 16px">Web view hiển thị nội dung web ngay trong app.</p>' }: WebViewProps) {
  return (
    <div className="hig hig-webview">
      <div className="hig-webview__bar">
        <button type="button" className="hig-btn hig-btn--plain hig-btn--small" style={{ ['--tint' as string]: 'var(--hig-blue)' }}>
          Xong
        </button>
        <span className="hig-webview__url">🔒 {url}</span>
        <span style={{ width: 40 }} />
      </div>
      <iframe title={url} srcDoc={html} sandbox="" />
    </div>
  );
}

// ---------------- Charts ----------------
export type ChartDatum = { label: string; value: number };
export type ChartProps = { data: ChartDatum[]; type?: 'bar' | 'line'; title?: string; unit?: string; color?: string };
export function Chart({ data, type = 'bar', title = 'Số bước mỗi ngày', unit = '', color = 'var(--hig-blue)' }: ChartProps) {
  const W = 420, H = 200, pad = 28;
  const max = Math.max(...data.map((d) => d.value)) * 1.1 || 1;
  const x = (i: number) => pad + (i + 0.5) * ((W - pad * 2) / data.length);
  const y = (v: number) => H - pad - (v / max) * (H - pad * 2);
  const bw = ((W - pad * 2) / data.length) * 0.6;
  const avg = data.reduce((s, d) => s + d.value, 0) / data.length;
  return (
    <figure className="hig" style={{ margin: 0, width: W }}>
      <figcaption style={{ fontSize: 13, color: 'var(--hig-label-2)' }}>{title}</figcaption>
      <div style={{ fontSize: 28, fontWeight: 600 }}>
        {Math.round(avg).toLocaleString('vi-VN')} <span style={{ fontSize: 15, color: 'var(--hig-label-2)' }}>{unit} trung bình</span>
      </div>
      <svg width={W} height={H} role="img" aria-label={`${title}: ${data.map((d) => `${d.label} ${d.value}`).join(', ')}`}>
        {[0, 0.5, 1].map((t) => (
          <line key={t} x1={pad} x2={W - pad} y1={y(max * t / 1.1)} y2={y(max * t / 1.1)} stroke="var(--hig-separator)" strokeDasharray={t ? '2 3' : undefined} />
        ))}
        {type === 'bar'
          ? data.map((d, i) => <rect key={d.label} x={x(i) - bw / 2} y={y(d.value)} width={bw} height={H - pad - y(d.value)} rx={4} fill={color} />)
          : (
            <>
              <polyline fill="none" stroke={color} strokeWidth={3} strokeLinejoin="round" points={data.map((d, i) => `${x(i)},${y(d.value)}`).join(' ')} />
              {data.map((d, i) => <circle key={d.label} cx={x(i)} cy={y(d.value)} r={4} fill="#fff" stroke={color} strokeWidth={2} />)}
            </>
          )}
        <line x1={pad} x2={W - pad} y1={y(avg)} y2={y(avg)} stroke="var(--hig-orange)" strokeDasharray="4 4" />
        {data.map((d, i) => (
          <text key={d.label} x={x(i)} y={H - 8} textAnchor="middle" fontSize={11} fill="var(--hig-label-2)">
            {d.label}
          </text>
        ))}
      </svg>
    </figure>
  );
}
