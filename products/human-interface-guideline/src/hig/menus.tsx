import React, { useState } from 'react';
import { MenuList, useDismiss, useToggle, type MenuItem } from './Menu';
import { artOf } from './content';
import './hig.css';

// ---------------- Menus ----------------
export type MenuProps = { title?: string; items: MenuItem[]; glass?: boolean };
/** Menu dang mo san, de xem cau truc: nhom, dau phan cach, muc huy. */
export function Menu({ title, items, glass }: MenuProps) {
  return (
    <div className="hig" style={{ position: 'relative', height: 40 + items.length * 44, width: 260 }}>
      <MenuList title={title} items={items} glass={glass} style={{ top: 0 }} />
    </div>
  );
}

// ---------------- Context menus ----------------
export type ContextMenuProps = { items: MenuItem[]; preview?: string };
export function ContextMenu({ items, preview = 'Ảnh chuyến đi' }: ContextMenuProps) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const close = React.useCallback(() => setPos(null), []);
  const ref = useDismiss(!!pos, close);
  return (
    <div className="hig" ref={ref} style={{ position: 'relative', width: 420, height: 360 }}>
      <div
        role="img"
        aria-label={`${preview}. Nhấn chuột phải hoặc giữ lâu để mở menu.`}
        tabIndex={0}
        onContextMenu={(e) => {
          e.preventDefault();
          const r = e.currentTarget.getBoundingClientRect();
          setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
        }}
        onKeyDown={(e) => {
          if (e.key === 'ContextMenu' || (e.shiftKey && e.key === 'F10')) setPos({ x: 40, y: 40 });
        }}
        style={{ width: 220, height: 150, borderRadius: 14, background: artOf(1), display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 600, transform: pos ? 'scale(1.03)' : undefined, transition: 'transform 0.2s', boxShadow: pos ? 'var(--hig-shadow)' : undefined }}
      >
        Nhấn chuột phải
      </div>
      {pos && <MenuList items={items} onClose={close} glass style={{ top: pos.y, left: pos.x }} />}
    </div>
  );
}

// ---------------- Edit menus ----------------
export type EditMenuProps = { actions?: string[] };
export function EditMenu({ actions = ['Cắt', 'Sao chép', 'Dán', 'Chọn tất cả', 'Tra cứu', '›'] }: EditMenuProps) {
  return (
    <div className="hig" style={{ display: 'grid', gap: 10, justifyItems: 'start' }}>
      <div className="hig-editmenu" role="menu" aria-label="Sửa">
        {actions.map((a) => (
          <button key={a} type="button" role="menuitem" aria-label={a === '›' ? 'Thêm' : undefined}>
            {a}
          </button>
        ))}
      </div>
      <p style={{ fontSize: 17, margin: 0 }}>
        Thiết kế là <span style={{ background: 'color-mix(in srgb, var(--hig-blue) 25%, transparent)' }}>cách nó hoạt động</span>, không chỉ là vẻ ngoài.
      </p>
    </div>
  );
}

// ---------------- Home Screen quick actions ----------------
export type QuickAction = { label: string; icon: string; subtitle?: string };
export type QuickActionsProps = { app?: string; icon?: string; actions: QuickAction[] };
export function HomeScreenQuickActions({ app = 'Ghi chú', icon = '✎', actions }: QuickActionsProps) {
  return (
    <div className="hig hig-glass-backdrop" style={{ width: 360, justifyItems: 'start' }}>
      <ul className="hig-menu hig-glass" role="menu" aria-label={`Tác vụ nhanh của ${app}`} style={{ position: 'static', width: 260 }}>
        {actions.map((a) => (
          <li key={a.label} role="none">
            <button type="button" role="menuitem" className="hig-menu__item">
              <span>
                {a.label}
                {a.subtitle && <span style={{ display: 'block', fontSize: 13, color: 'var(--hig-label-2)' }}>{a.subtitle}</span>}
              </span>
              <span className="hig-menu__icon">{a.icon}</span>
            </button>
          </li>
        ))}
      </ul>
      <div style={{ display: 'grid', justifyItems: 'center', gap: 4, color: '#fff', fontSize: 12 }}>
        <button type="button" className="hig-appicon" style={{ background: 'linear-gradient(#ffd60a, #ff9f0a)' }} aria-label={app}>
          {icon}
        </button>
        {app}
      </div>
    </div>
  );
}

// ---------------- Dock menus ----------------
export type DockMenuProps = { items: MenuItem[] };
export function DockMenu({ items }: DockMenuProps) {
  const { open, setOpen, close } = useToggle(true);
  const ref = useDismiss(open, close);
  return (
    <div className="hig hig-glass-backdrop" style={{ width: 420, height: 340, alignContent: 'end', justifyItems: 'center' }}>
      <div ref={ref} style={{ position: 'relative' }}>
        {open && <MenuList items={items} onClose={close} glass style={{ top: 'auto', bottom: 'calc(100% + 10px)', left: 40 }} />}
        <div className="hig-dock hig-glass">
          {['⌘', '✉︎', '♫', '✎'].map((g, i) => (
            <button
              key={g}
              type="button"
              className="hig-dock__app"
              style={{ background: artOf(i + 2) }}
              aria-label={`Ứng dụng ${i + 1}`}
              onContextMenu={(e) => {
                e.preventDefault();
                setOpen(true);
              }}
              onClick={() => setOpen(!open)}
            >
              {g}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------------- The menu bar ----------------
export type MenuBarProps = { app?: string; menus: { title: string; items: (MenuItem & { shortcut?: string })[] }[] };
export function MenuBar({ app = 'Storybook', menus }: MenuBarProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const close = React.useCallback(() => setOpenIdx(null), []);
  const ref = useDismiss(openIdx !== null, close);
  const all = [{ title: app, items: [{ label: `Giới thiệu ${app}` }, { type: 'separator' as const }, { label: 'Cài đặt…', shortcut: '⌘,' }, { type: 'separator' as const }, { label: `Thoát ${app}`, shortcut: '⌘Q' }] }, ...menus];
  return (
    <div className="hig" style={{ height: 300 }}>
      <nav className="hig-menubar" ref={ref as React.RefObject<HTMLDivElement>} role="menubar" aria-label="Thanh menu">
        <span className="hig-menubar__apple" aria-hidden>
          ●
        </span>
        {all.map((m, i) => (
          <div key={m.title} className="hig-menu-anchor">
            <button type="button" role="menuitem" aria-haspopup="menu" aria-expanded={openIdx === i} style={{ fontWeight: i === 0 ? 700 : 400 }} onClick={() => setOpenIdx(openIdx === i ? null : i)} onMouseEnter={() => openIdx !== null && setOpenIdx(i)}>
              {m.title}
            </button>
            {openIdx === i && (
              <ul className="hig-menu" role="menu">
                {m.items.map((it, j) =>
                  it.type === 'separator' ? (
                    <li key={j} className="hig-menu__sep" role="separator" />
                  ) : (
                    <li key={j} role="none">
                      <button type="button" role="menuitem" className="hig-menu__item" disabled={it.disabled} onClick={close}>
                        {it.label}
                        {'shortcut' in it && it.shortcut && <span className="hig-shortcut">{it.shortcut}</span>}
                      </button>
                    </li>
                  ),
                )}
              </ul>
            )}
          </div>
        ))}
        <span style={{ marginLeft: 'auto', fontSize: 13 }}>Th 6 15:47</span>
      </nav>
    </div>
  );
}
