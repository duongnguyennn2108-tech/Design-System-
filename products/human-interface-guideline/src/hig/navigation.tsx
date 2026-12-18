import React, { useState, type ReactNode } from 'react';
import { SegmentedControl } from './controls';
import './hig.css';

// ---------------- Search fields ----------------
export type SearchFieldProps = { placeholder?: string; value?: string; showCancel?: boolean; onChange?: (v: string) => void; glass?: boolean };
export function SearchField({ placeholder = 'Tìm kiếm', value = '', showCancel = true, onChange, glass }: SearchFieldProps) {
  const [v, setV] = useState(value);
  const [focus, setFocus] = useState(false);
  const set = (x: string) => {
    setV(x);
    onChange?.(x);
  };
  return (
    <div className="hig hig-search-row">
      <div className={`hig-search${glass ? ' hig-search--glass hig-glass' : ''}`} role="search">
        <span aria-hidden>⌕</span>
        <input type="search" aria-label={placeholder} placeholder={placeholder} value={v} onFocus={() => setFocus(true)} onChange={(e) => set(e.target.value)} />
        {v && (
          <button type="button" className="hig-clear" aria-label="Xoá" onClick={() => set('')}>
            ✕
          </button>
        )}
      </div>
      {showCancel && (focus || v) && (
        <button
          type="button"
          className="hig-btn hig-btn--plain hig-btn--medium"
          style={{ ['--tint' as string]: 'var(--hig-blue)', fontWeight: 400 }}
          onClick={() => {
            set('');
            setFocus(false);
          }}
        >
          Huỷ
        </button>
      )}
    </div>
  );
}

// ---------------- Searching (pattern) ----------------
export type SearchingProps = { items: string[]; scopes?: string[]; recent?: string[] };
export function Searching({ items, scopes = ['Tất cả', 'Tài liệu', 'Ảnh'], recent = ['Báo cáo quý', 'Logo'] }: SearchingProps) {
  const [q, setQ] = useState('');
  const res = q ? items.filter((i) => i.toLowerCase().includes(q.toLowerCase())) : [];
  const hl = (s: string) => {
    const i = s.toLowerCase().indexOf(q.toLowerCase());
    return i < 0 ? s : (
      <>
        {s.slice(0, i)}
        <mark>{s.slice(i, i + q.length)}</mark>
        {s.slice(i + q.length)}
      </>
    );
  };
  return (
    <div className="hig" style={{ width: 380 }}>
      <SearchField onChange={setQ} />
      <div className="hig-scope">
        <SegmentedControl options={scopes} label="Phạm vi tìm" />
      </div>
      {!q ? (
        <>
          <div className="hig-list__header" style={{ padding: '16px 0 0' }}>
            Tìm gần đây
          </div>
          <ul className="hig-results">
            {recent.map((r) => (
              <li key={r}>🕘 {r}</li>
            ))}
          </ul>
        </>
      ) : res.length ? (
        <ul className="hig-results" aria-live="polite">
          {res.map((r) => (
            <li key={r}>{hl(r)}</li>
          ))}
        </ul>
      ) : (
        <p style={{ textAlign: 'center', color: 'var(--hig-label-2)', marginTop: 32 }} aria-live="polite">
          Không có kết quả cho “{q}”
        </p>
      )}
    </div>
  );
}

// ---------------- Page controls ----------------
export type PageControlProps = { pages?: number; current?: number };
export function PageControl({ pages = 5, current = 0 }: PageControlProps) {
  const [c, setC] = useState(current);
  return (
    <div className="hig" style={{ display: 'grid', justifyItems: 'center', gap: 8 }}>
      <div style={{ width: 280, height: 140, borderRadius: 12, display: 'grid', placeItems: 'center', fontSize: 24, fontWeight: 600, color: '#fff', background: `hsl(${c * 60 + 200} 70% 55%)` }}>Trang {c + 1}</div>
      <div className="hig-pagecontrol" role="tablist" aria-label="Trang">
        {Array.from({ length: pages }, (_, i) => (
          <button key={i} type="button" role="tab" aria-current={i === c} aria-selected={i === c} aria-label={`Trang ${i + 1}`} onClick={() => setC(i)} />
        ))}
      </div>
    </div>
  );
}

// ---------------- Path controls ----------------
export type PathControlProps = { path: string[] };
export function PathControl({ path }: PathControlProps) {
  const [p, setP] = useState(path);
  return (
    <nav className="hig hig-path" aria-label="Đường dẫn">
      {p.map((seg, i) => (
        <React.Fragment key={i}>
          {i > 0 && <span className="hig-path__sep">›</span>}
          <button type="button" aria-current={i === p.length - 1 ? 'location' : undefined} onClick={() => setP(p.slice(0, i + 1))}>
            <span aria-hidden>{i === p.length - 1 && seg.includes('.') ? '📄' : '📁'}</span>
            {seg}
          </button>
        </React.Fragment>
      ))}
    </nav>
  );
}

// ---------------- Tab bars ----------------
export type Tab = { label: string; icon: string; badge?: number };
export type TabBarProps = { tabs: Tab[]; selected?: number; glass?: boolean };
export function TabBar({ tabs, selected = 0, glass }: TabBarProps) {
  const [s, setS] = useState(selected);
  if (glass)
    return (
      <div className="hig hig-glass-backdrop" style={{ width: 390, height: 300, padding: 0, alignContent: 'end', justifyItems: 'stretch' }}>
        <div style={{ position: 'absolute', top: 24, left: 24, fontSize: 28, fontWeight: 700, color: '#fff' }}>{tabs[s].label}</div>
        <div className="hig-tabbar hig-tabbar--glass hig-glass" role="tablist">
          {tabs.map((t, i) => (
            <button key={t.label} type="button" role="tab" aria-selected={i === s} onClick={() => setS(i)}>
              <span className="hig-tabbar__icon" aria-hidden>
                {t.icon}
              </span>
              {t.label}
              {t.badge ? <span className="hig-tabbar__badge">{t.badge}</span> : null}
            </button>
          ))}
        </div>
      </div>
    );
  return (
    <div className="hig" style={{ width: 390, borderRadius: 16, overflow: 'hidden', boxShadow: 'var(--hig-shadow)' }}>
      <div style={{ height: 160, display: 'grid', placeItems: 'center', fontSize: 28, fontWeight: 700, background: '#fff' }}>{tabs[s].label}</div>
      <div className="hig-tabbar" role="tablist">
        {tabs.map((t, i) => (
          <button key={t.label} type="button" role="tab" aria-selected={i === s} onClick={() => setS(i)}>
            <span className="hig-tabbar__icon" aria-hidden>
              {t.icon}
            </span>
            {t.label}
            {t.badge ? <span className="hig-tabbar__badge">{t.badge}</span> : null}
          </button>
        ))}
      </div>
    </div>
  );
}

// ---------------- Tab views ----------------
export type TabViewProps = { tabs: { label: string; content: ReactNode }[] };
export function TabView({ tabs }: TabViewProps) {
  const [s, setS] = useState(tabs[0].label);
  return (
    <div className="hig hig-tabview">
      <div className="hig-tabview__tabs">
        <SegmentedControl options={tabs.map((t) => t.label)} value={s} onChange={setS} label="Thẻ" />
      </div>
      <div className="hig-tabview__panel" role="tabpanel">
        {tabs.find((t) => t.label === s)?.content}
      </div>
    </div>
  );
}

// ---------------- Toolbars ----------------
export type ToolbarItem = { icon: string; label: string };
export type ToolbarProps = { title?: string; leading?: ToolbarItem[]; trailing?: ToolbarItem[]; search?: boolean; glass?: boolean };
export function Toolbar({ title = 'Tài liệu', leading = [{ icon: '‹', label: 'Quay lại' }, { icon: '›', label: 'Tiến' }], trailing = [{ icon: '⇪', label: 'Chia sẻ' }, { icon: '＋', label: 'Mới' }], search = true, glass }: ToolbarProps) {
  return (
    <div className={`hig hig-toolbar${glass ? ' hig-toolbar--glass hig-glass' : ''}`} role="toolbar" aria-label={title}>
      {leading.map((b) => (
        <button key={b.label} type="button" className="hig-toolbar__btn" aria-label={b.label} title={b.label}>
          {b.icon}
        </button>
      ))}
      <span className="hig-toolbar__title">{title}</span>
      {trailing.map((b) => (
        <button key={b.label} type="button" className="hig-toolbar__btn" aria-label={b.label} title={b.label}>
          {b.icon}
        </button>
      ))}
      {search && (
        <div className="hig-search" style={{ width: 160, height: 28, fontSize: 13 }}>
          <span aria-hidden>⌕</span>
          <input aria-label="Tìm kiếm" placeholder="Tìm kiếm" style={{ fontSize: 13 }} />
        </div>
      )}
    </div>
  );
}

/** Thanh dieu huong iOS voi tieu de lon. */
export function NavigationBar({ title = 'Hộp thư', back = 'Tài khoản', action = 'Sửa' }: { title?: string; back?: string; action?: string }) {
  return (
    <header className="hig hig-navbar">
      <div className="hig-navbar__row">
        <button type="button" className="hig-btn hig-btn--plain hig-btn--small" style={{ ['--tint' as string]: 'var(--hig-blue)', fontWeight: 400, fontSize: 17 }}>
          ‹ {back}
        </button>
        <button type="button" className="hig-btn hig-btn--plain hig-btn--small" style={{ ['--tint' as string]: 'var(--hig-blue)', fontWeight: 400, fontSize: 17 }}>
          {action}
        </button>
      </div>
      <h1 className="hig-navbar__title" style={{ margin: 0 }}>
        {title}
      </h1>
    </header>
  );
}

// ---------------- Sidebars ----------------
export type SidebarSection = { title?: string; items: { label: string; icon: string; count?: number }[] };
export type SidebarProps = { sections: SidebarSection[]; selected?: string };
export function Sidebar({ sections, selected }: SidebarProps) {
  const [s, setS] = useState(selected ?? sections[0].items[0].label);
  return (
    <nav className="hig hig-sidebar" aria-label="Thanh bên">
      {sections.map((sec, i) => (
        <div key={i}>
          {sec.title && <div className="hig-sidebar__section">{sec.title}</div>}
          {sec.items.map((it) => (
            <button key={it.label} type="button" className="hig-sidebar__item" aria-current={it.label === s} onClick={() => setS(it.label)}>
              <span aria-hidden>{it.icon}</span>
              <span>{it.label}</span>
              {it.count !== undefined && <span className="hig-sidebar__count">{it.count}</span>}
            </button>
          ))}
        </div>
      ))}
    </nav>
  );
}

// ---------------- Split views ----------------
const MAIL = [
  { from: 'Phòng Đào tạo', subject: 'Lịch thi học kỳ', body: 'Lịch thi học kỳ I đã được cập nhật trên cổng thông tin.' },
  { from: 'Nhóm Thiết kế', subject: 'Review design system', body: 'Hẹn review các component HIG lúc 15:00 thứ Sáu.' },
  { from: 'Thư viện', subject: 'Sách sắp hết hạn', body: 'Cuốn "Designing Interfaces" sẽ hết hạn mượn sau 2 ngày.' },
];
export type SplitViewProps = { columns?: 2 | 3 };
export function SplitView({ columns = 3 }: SplitViewProps) {
  const [i, setI] = useState(0);
  return (
    <div className="hig hig-split">
      {columns === 3 && (
        <div className="hig-split__pane" style={{ flex: '0 0 180px' }}>
          <Sidebar sections={[{ items: [{ label: 'Hộp thư đến', icon: '✉︎', count: 3 }, { label: 'Đã gửi', icon: '➤' }, { label: 'Thùng rác', icon: '🗑' }] }]} />
        </div>
      )}
      <ul className="hig-split__pane hig-list" style={{ flex: '0 0 240px', borderRadius: 0 }}>
        {MAIL.map((m, j) => (
          <li key={j} className="hig-list__row hig-list__row--button" style={{ display: 'block', padding: '10px 16px', background: i === j ? 'var(--hig-blue)' : undefined, color: i === j ? '#fff' : undefined }} onClick={() => setI(j)}>
            <strong style={{ fontSize: 15 }}>{m.from}</strong>
            <div style={{ fontSize: 13 }}>{m.subject}</div>
          </li>
        ))}
      </ul>
      <article style={{ flex: 1, padding: 20 }}>
        <h3 style={{ margin: '0 0 4px', fontSize: 20 }}>{MAIL[i].subject}</h3>
        <div style={{ fontSize: 13, color: 'var(--hig-label-2)', marginBottom: 12 }}>Từ: {MAIL[i].from}</div>
        <p style={{ fontSize: 15 }}>{MAIL[i].body}</p>
      </article>
    </div>
  );
}

// ---------------- Column views ----------------
export type Tree = { [name: string]: Tree | null };
export type ColumnViewProps = { tree: Tree };
export function ColumnView({ tree }: ColumnViewProps) {
  const [path, setPath] = useState<string[]>([]);
  const cols: Tree[] = [tree];
  path.forEach((p, i) => {
    const next = cols[i][p];
    if (next) cols.push(next);
  });
  return (
    <div className="hig hig-columns">
      {cols.map((c, i) => (
        <div key={i} className="hig-columns__col" role="listbox" aria-label={`Cột ${i + 1}`}>
          {Object.entries(c).map(([name, child]) => (
            <button key={name} type="button" role="option" aria-selected={path[i] === name} className="hig-columns__item" onClick={() => setPath([...path.slice(0, i), name])}>
              <span>
                {child ? '📁' : '📄'} {name}
              </span>
              {child && <span>›</span>}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

// ---------------- Outline views ----------------
export type OutlineViewProps = { tree: Tree; defaultExpanded?: string[] };
export function OutlineView({ tree, defaultExpanded = [] }: OutlineViewProps) {
  const [open, setOpen] = useState<string[]>(defaultExpanded);
  const [sel, setSel] = useState<string>();
  const render = (t: Tree, prefix: string) =>
    Object.entries(t).map(([name, child]) => {
      const key = prefix + '/' + name;
      const isOpen = open.includes(name);
      return (
        <li key={key} role="treeitem" aria-expanded={child ? isOpen : undefined} aria-selected={sel === key}>
          <div className="hig-outline__row" aria-selected={sel === key} onClick={() => setSel(key)}>
            {child ? (
              <button type="button" className="hig-outline__tw" aria-label={isOpen ? 'Thu gọn' : 'Mở rộng'} aria-expanded={isOpen} onClick={(e) => {
                e.stopPropagation();
                setOpen(isOpen ? open.filter((x) => x !== name) : [...open, name]);
              }}>
                ▶
              </button>
            ) : (
              <span style={{ width: 14 }} />
            )}
            {child ? '📁' : '📄'} {name}
          </div>
          {child && isOpen && <ul role="group">{render(child, key)}</ul>}
        </li>
      );
    });
  return (
    <ul className="hig hig-outline" role="tree" aria-label="Cây thư mục">
      {render(tree, '')}
    </ul>
  );
}
