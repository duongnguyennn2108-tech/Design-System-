import { useEffect, useRef, useState } from 'react';

type Props = {
  /** Markup cua component sakuga, vi du <sakuga-toggle label="..."></sakuga-toggle> */
  html: string;
  /** Cac su kien can nghe (change, click, swipe, ...) */
  events: string[];
};

type SakugaEl = HTMLElement & { done?: () => void; show?: (msg: string) => void; value?: unknown; checked?: boolean };

// Hien thi detail cua su kien; bo qua cac node DOM de JSON khong bi loi.
const describe = (detail: unknown) => {
  if (detail == null) return '';
  try {
    return JSON.stringify(detail, (_k, v) => (v instanceof Node ? `<${v.nodeName.toLowerCase()}>` : v));
  } catch {
    return String(detail);
  }
};

export function SakugaDemo({ html, events }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [last, setLast] = useState<string>('chưa có');

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    root.innerHTML = html;
    const off: Array<() => void> = [];
    const on = (el: EventTarget, type: string, fn: (e: Event) => void) => {
      el.addEventListener(type, fn);
      off.push(() => el.removeEventListener(type, fn));
    };

    // Nghe su kien tren chinh cac the sakuga-* (khong nghe click tu cac phan tu khac).
    root.querySelectorAll<SakugaEl>('*').forEach((el) => {
      if (!el.tagName.toLowerCase().startsWith('sakuga-')) return;
      events.forEach((type) =>
        on(el, type, (e) => {
          if (e.target !== el) return;
          const extra =
            typeof el.checked === 'boolean' ? ` · checked=${el.checked}` : el.value !== undefined ? ` · value=${describe(el.value)}` : '';
          setLast(`${el.tagName.toLowerCase()} → ${type} ${describe((e as CustomEvent).detail)}${extra}`);
        }),
      );
    });

    // Nut chinh: goi el.done() sau khi bam, giong demo goc.
    const primary = root.querySelector<SakugaEl>('sakuga-button[data-demo="primary"]');
    if (primary) on(primary, 'click', () => window.setTimeout(() => primary.done?.(), 760));

    // Toast: bam Luu thi hien thong bao.
    const save = root.querySelector('[data-demo="save"]');
    const toast = root.querySelector<SakugaEl>('sakuga-toast');
    if (save && toast) on(save, 'click', () => { toast.show?.('Đã lưu thành công!'); setLast('sakuga-toast → show("Đã lưu thành công!")'); });

    return () => {
      off.forEach((f) => f());
      root.innerHTML = '';
    };
  }, [html, events]);

  return (
    <div style={{ display: 'grid', gap: 16, justifyItems: 'start', padding: 24 }}>
      <div ref={ref} style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }} />
      <p data-testid="sakuga-last-event" style={{ color: 'var(--sk-dim)', font: '500 13px/1.4 system-ui, sans-serif', margin: 0 }}>
        Sự kiện: {last}
      </p>
    </div>
  );
}
