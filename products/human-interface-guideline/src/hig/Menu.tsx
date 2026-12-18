import React, { useEffect, useRef, useState, type ReactNode } from 'react';

export type MenuItem =
  | { type?: 'item'; label: string; icon?: ReactNode; checked?: boolean; destructive?: boolean; disabled?: boolean; onSelect?: () => void }
  | { type: 'separator' };

/** Danh sach lua chon dang menu he thong (dung chung cho pop-up, pull-down, context menu). */
export function MenuList({ items, title, onClose, style, glass }: { items: MenuItem[]; title?: string; onClose?: () => void; style?: React.CSSProperties; glass?: boolean }) {
  return (
    <ul className={`hig-menu${glass ? ' hig-glass' : ''}`} role="menu" style={style}>
      {title && <li className="hig-menu__title" role="presentation">{title}</li>}
      {items.map((item, i) =>
        item.type === 'separator' ? (
          <li key={i} className="hig-menu__sep" role="separator" />
        ) : (
          <li key={i} role="none">
            <button
              type="button"
              role={item.checked !== undefined ? 'menuitemradio' : 'menuitem'}
              aria-checked={item.checked}
              disabled={item.disabled}
              className={`hig-menu__item${item.destructive ? ' hig-menu__item--destructive' : ''}`}
              onClick={() => {
                item.onSelect?.();
                onClose?.();
              }}
            >
              {item.checked !== undefined && <span className="hig-menu__check">{item.checked ? '✓' : ''}</span>}
              {item.label}
              {item.icon && <span className="hig-menu__icon">{item.icon}</span>}
            </button>
          </li>
        ),
      )}
    </ul>
  );
}

/** Dong menu khi bam ra ngoai hoac nhan Esc. */
export function useDismiss(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, close]);
  return ref;
}

export function useToggle(initial = false) {
  const [open, setOpen] = useState(initial);
  return { open, setOpen, close: React.useCallback(() => setOpen(false), []) };
}
