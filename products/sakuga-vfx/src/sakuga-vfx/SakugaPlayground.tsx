import { useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties } from 'react';

type Props = {
  /** Ten the, vi du 'sakuga-toggle' */
  tag: string;
  /** HTML ban dau de dat component len trang */
  html: string;
};

type SakugaCtor = CustomElementConstructor & { css?: string };

const VAR_NAMES = ['--sk-ink', '--sk-card', '--sk-dim', '--sk-soft', '--sk-pri', '--sk-pri-ink', '--sk-acc', '--sk-track', '--sk-r', '--sk-bw', '--sk-sh'];

const readVars = () => {
  const cs = getComputedStyle(document.documentElement);
  return VAR_NAMES.map((n) => `${n}: ${cs.getPropertyValue(n).trim()};`).join('\n');
};

// Lay HTML ben trong shadow root (bo the style) de xem cau truc thuc te.
const readShadowHtml = (root: HTMLElement | null, tag: string) => {
  const el = root?.querySelector(tag);
  if (!el?.shadowRoot) return '';
  const clone = document.createElement('div');
  clone.innerHTML = el.shadowRoot.innerHTML;
  clone.querySelectorAll('style, canvas').forEach((n) => n.remove());
  return clone.innerHTML.replace(/></g, '>\n<').trim();
};

const box: CSSProperties = { border: '1px solid #d0d4e4', borderRadius: 8, overflow: 'hidden', background: '#fff' };
const head: CSSProperties = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 10px', background: '#f3f4f8', font: '600 12px/1.4 system-ui, sans-serif', color: '#1d1a4a' };
const area: CSSProperties = { width: '100%', minHeight: 140, border: 0, padding: 10, font: '12px/1.5 ui-monospace, SFMono-Regular, Menlo, monospace', resize: 'vertical', boxSizing: 'border-box', outline: 'none' };
const btn: CSSProperties = { border: '1px solid #c9cbe0', background: '#fff', borderRadius: 6, padding: '2px 8px', font: '500 11px/1.6 system-ui, sans-serif', cursor: 'pointer', marginLeft: 6 };

function Panel({ title, value, onChange, onReset, readOnly, minHeight }: { title: string; value: string; onChange?: (v: string) => void; onReset?: () => void; readOnly?: boolean; minHeight?: number }) {
  const [copied, setCopied] = useState(false);
  return (
    <div style={box}>
      <div style={head}>
        <span>{title}</span>
        <span>
          {onReset && (
            <button type="button" style={btn} onClick={onReset}>
              Đặt lại
            </button>
          )}
          <button
            type="button"
            style={btn}
            onClick={() => {
              navigator.clipboard?.writeText(value).then(() => {
                setCopied(true);
                window.setTimeout(() => setCopied(false), 1200);
              });
            }}
          >
            {copied ? 'Đã copy' : 'Copy'}
          </button>
        </span>
      </div>
      <textarea
        aria-label={title}
        spellCheck={false}
        readOnly={readOnly}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        style={{ ...area, minHeight: minHeight ?? area.minHeight, background: readOnly ? '#fafbfd' : '#fff' }}
      />
    </div>
  );
}

/**
 * Xem va sua truc tiep HTML, CSS va bien mau --sk-* cua mot component Sakuga.
 * Thay doi chi ap dung trong trang nay (khong ghi vao file). Bam Copy de lay ket qua.
 */
export function SakugaPlayground({ tag, html }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const ctor = customElements.get(tag) as SakugaCtor | undefined;
  const originalCss = useMemo(() => (ctor?.css ?? '').replace(/^\n+|\s+$/g, ''), [ctor]);
  const originalVars = useMemo(readVars, []);

  const [markup, setMarkup] = useState(html);
  const [css, setCss] = useState(originalCss);
  const [vars, setVars] = useState(originalVars);
  const [shadowHtml, setShadowHtml] = useState('');

  // Ve lai component moi khi HTML doi.
  useEffect(() => {
    const root = stage.current;
    if (!root) return;
    root.innerHTML = markup;
    const t = window.setTimeout(() => setShadowHtml(readShadowHtml(root, tag)), 50);
    return () => window.clearTimeout(t);
  }, [markup, tag]);

  // Thay CSS ben trong shadow root: giu phan CSS nen chung, doi phan CSS rieng cua component.
  useEffect(() => {
    const root = stage.current;
    if (!root) return;
    root.querySelectorAll(tag).forEach((el) => {
      const style = el.shadowRoot?.querySelector('style');
      if (!style) return;
      const full = (style.dataset.original ??= style.textContent ?? '');
      const raw = ctor?.css ?? '';
      const base = raw && full.endsWith(raw) ? full.slice(0, full.length - raw.length) : full;
      style.textContent = base + css;
    });
  }, [css, markup, tag, ctor]);

  // Bien mau --sk-* dat tren khung chua; shadow DOM ke thua bien CSS.
  const stageStyle = useMemo(() => {
    const s: Record<string, string> = {};
    for (const line of vars.split(/[;\n]/)) {
      const m = line.match(/^\s*(--[\w-]+)\s*:\s*(.+?)\s*$/);
      if (m) s[m[1]] = m[2];
    }
    return s as CSSProperties;
  }, [vars]);

  if (!ctor) return <p>Chưa nạp được thẻ {tag}. Kiểm tra preview-head.html.</p>;

  return (
    <div style={{ display: 'grid', gap: 16, padding: 8, maxWidth: 1100 }}>
      <div ref={stage} style={{ ...stageStyle, padding: 32, minHeight: 160, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', border: '1px dashed #c9cbe0', borderRadius: 8 }} />
      <p style={{ margin: 0, font: '12px/1.5 system-ui, sans-serif', color: '#666875' }}>
        Sửa trực tiếp bên dưới, component phía trên đổi ngay. Thay đổi chỉ có trong trang này; bấm Copy để lấy kết quả.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16 }}>
        <Panel title="HTML (cách dùng)" value={markup} onChange={setMarkup} onReset={() => setMarkup(html)} minHeight={90} />
        <Panel title="Biến màu --sk-*" value={vars} onChange={setVars} onReset={() => setVars(originalVars)} minHeight={90} />
      </div>
      <Panel title={`CSS của ${tag} (static css)`} value={css} onChange={setCss} onReset={() => setCss(originalCss)} minHeight={260} />
      <Panel title="HTML bên trong (shadow DOM, chỉ xem)" value={shadowHtml} readOnly minHeight={160} />
    </div>
  );
}
