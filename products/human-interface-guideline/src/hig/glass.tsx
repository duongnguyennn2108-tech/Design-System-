import type { CSSProperties, ReactNode } from 'react';
import './hig.css';
import './glass.css';

export type GlassMode = 'off' | 'light' | 'dark';

/**
 * San khau Liquid Glass: dat hinh nen nhieu mau phia sau va bat giao dien kinh
 * cho moi control HIG ben trong (lop .hig-glass-on).
 */
export function GlassStage({ mode = 'light', children, style }: { mode?: Exclude<GlassMode, 'off'>; children: ReactNode; style?: CSSProperties }) {
  return (
    <div className={`hig hig-glass-on hig-glass-stage${mode === 'dark' ? ' hig-glass-stage--dark' : ''}`} style={style}>
      <div className="hig-glass-stage__content">{children}</div>
    </div>
  );
}

/** Mot tam kinh dung chung (thanh tab, toolbar, the noi...). */
export function GlassPanel({ children, className = '', style, radius = 24 }: { children: ReactNode; className?: string; style?: CSSProperties; radius?: number }) {
  return (
    <div className={`hig hig-glass ${className}`} style={{ borderRadius: radius, ...style }}>
      {children}
    </div>
  );
}

export type TabBarItem = { icon: ReactNode; label: string };
/** Thanh tab noi kieu iOS 26/27: vien thuoc bang kinh, tab dang chon la mot thau kinh sang hon. */
export function GlassTabBar({ items, selected = 0, onSelect }: { items: TabBarItem[]; selected?: number; onSelect?: (i: number) => void }) {
  return (
    <div className="hig hig-glass hig-glass-tabbar" role="tablist" aria-label="Thanh tab">
      {items.map((it, i) => (
        <button key={it.label} type="button" role="tab" aria-selected={i === selected} className="hig-glass-tabbar__item" onClick={() => onSelect?.(i)}>
          <span aria-hidden>{it.icon}</span>
          <span>{it.label}</span>
        </button>
      ))}
    </div>
  );
}

/** Nut tron bang kinh (vd. nut tim kiem tach rieng canh thanh tab, nut tren toolbar). */
export function GlassCircleButton({ icon, label, onClick }: { icon: ReactNode; label: string; onClick?: () => void }) {
  return (
    <button type="button" className="hig hig-glass hig-glass-circle" aria-label={label} onClick={onClick}>
      <span aria-hidden>{icon}</span>
    </button>
  );
}
