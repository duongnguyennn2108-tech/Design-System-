import { forwardRef, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { CSSProperties, ForwardRefExoticComponent, ReactNode, RefAttributes } from 'react';

/** Phan tu <sakuga-*> sau khi file .js da dinh nghia no. */
export type SakugaElement = HTMLElement & Record<string, unknown>;

type AttrValue = string | number | boolean | null | undefined;

export type SakugaBaseProps = {
  id?: string;
  className?: string;
  style?: CSSProperties;
  /** Gui kem form (cac component co gia tri) */
  name?: string;
  children?: ReactNode;
};

/** Ten prop React -> ten su kien DOM, vi du { onChange: 'change' } */
type EventMap = Record<string, string>;

const toAttr = (key: string) => key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

function applyAttrs(el: HTMLElement, next: Record<string, string>, prev: Record<string, string>) {
  for (const key of Object.keys(prev)) if (!(key in next)) el.removeAttribute(key);
  for (const [key, value] of Object.entries(next)) if (el.getAttribute(key) !== value) el.setAttribute(key, value);
}

/**
 * Tao React component boc mot the <sakuga-*>.
 * - Cac prop (label, value, doneLabel, ...) duoc ghi thanh attribute HTML (doneLabel -> done-label),
 *   dung nhu khi viet the trong HTML. Attribute va children co san truoc khi the duoc gan vao trang.
 * - Cac prop su kien trong `events` duoc gan bang addEventListener; handler nhan CustomEvent<Detail>.
 * - ref tro toi chinh the <sakuga-*>, de goi method nhu ref.current.done().
 */
export function createSakuga<P extends object>(tag: string, events: EventMap, displayName: string) {
  const Component = forwardRef<SakugaElement, SakugaBaseProps & P>((props, ref) => {
    const host = useRef<HTMLSpanElement>(null);
    const [el, setEl] = useState<SakugaElement | null>(null);
    useImperativeHandle(ref, () => el as SakugaElement, [el]);

    const { className, style, children, ...rest } = props as SakugaBaseProps & Record<string, unknown>;
    const handlers: Record<string, unknown> = {};
    const attrs: Record<string, string> = {};
    for (const [key, value] of Object.entries(rest)) {
      if (key in events) handlers[key] = value;
      else if (value === true) attrs[toAttr(key)] = '';
      else if (value !== false && value != null) attrs[toAttr(key)] = String(value as AttrValue);
    }
    if (className) attrs.class = className;

    const latest = useRef({ handlers, attrs });
    const applied = useRef<Record<string, string>>({});

    // 1. Tao the (chua gan vao trang) voi day du attribute.
    useLayoutEffect(() => {
      const node = document.createElement(tag) as SakugaElement;
      applyAttrs(node, latest.current.attrs, {});
      applied.current = latest.current.attrs;
      const offs = Object.entries(events).map(([prop, type]) => {
        const fn = (e: Event) => {
          if (e.target !== node) return;
          (latest.current.handlers[prop] as ((e: Event) => void) | undefined)?.(e);
        };
        node.addEventListener(type, fn);
        return () => node.removeEventListener(type, fn);
      });
      setEl(node);
      return () => {
        offs.forEach((off) => off());
        node.remove();
      };
    }, []);

    // 2. Children da duoc render vao the qua portal -> gan the vao trang (connectedCallback chay luc nay).
    useLayoutEffect(() => {
      if (el && host.current && el.parentNode !== host.current) host.current.appendChild(el);
    }, [el]);

    // 3. Cap nhat attribute, style va handler khi prop doi.
    latest.current = { handlers, attrs };
    useLayoutEffect(() => {
      if (!el) return;
      applyAttrs(el, attrs, applied.current);
      applied.current = attrs;
      if (style || el.hasAttribute('style')) {
        el.removeAttribute('style');
        if (style) Object.assign(el.style, style);
      }
    });

    return (
      <span ref={host} style={{ display: 'contents' }}>
        {el && children != null ? createPortal(children, el) : null}
      </span>
    );
  }) as ForwardRefExoticComponent<SakugaBaseProps & P & RefAttributes<SakugaElement>>;
  Component.displayName = displayName;
  return Component;
}
