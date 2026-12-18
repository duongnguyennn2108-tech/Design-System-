import React, { useId, useRef, useState, type ReactNode } from 'react';
import { MenuList, useDismiss, useToggle, type MenuItem } from './Menu';
import './hig.css';

const tintOf = (role: 'normal' | 'destructive' | 'cancel') => (role === 'destructive' ? 'var(--hig-red)' : 'var(--hig-blue)');

// ---------------- Buttons ----------------
export type ButtonProps = {
  children: ReactNode;
  /** Kieu nut: filled (hanh dong chinh), tinted, gray, plain; glass va glassProminent la Liquid Glass (iOS 26/27) */
  variant?: 'filled' | 'tinted' | 'gray' | 'plain' | 'glass' | 'glassProminent';
  /** Vai tro: destructive to mau do, cancel dung cho nut huy */
  role?: 'normal' | 'destructive' | 'cancel';
  size?: 'small' | 'medium' | 'large';
  icon?: ReactNode;
  disabled?: boolean;
  onClick?: () => void;
};
export function Button({ children, variant = 'filled', role = 'normal', size = 'medium', icon, disabled, onClick }: ButtonProps) {
  return (
    <button
      type="button"
      className={`hig hig-btn hig-btn--${variant} hig-btn--${size}${variant.startsWith('glass') ? ` hig-glass hig-glass--interactive${variant === 'glassProminent' ? ' hig-glass--prominent' : ''}` : ''}`}
      style={{ ['--tint' as string]: tintOf(role), fontWeight: role === 'cancel' ? 400 : undefined }}
      disabled={disabled}
      onClick={onClick}
    >
      {icon}
      {children}
    </button>
  );
}

// ---------------- Toggles ----------------
export type ToggleProps = { label: string; checked?: boolean; disabled?: boolean; style?: 'switch' | 'checkbox'; onChange?: (v: boolean) => void };
export function Toggle({ label, checked: initial = false, disabled, style = 'switch', onChange }: ToggleProps) {
  const [on, setOn] = useState(initial);
  const set = (v: boolean) => {
    setOn(v);
    onChange?.(v);
  };
  if (style === 'checkbox')
    return (
      <label className="hig hig-check">
        <input type="checkbox" checked={on} disabled={disabled} onChange={(e) => set(e.target.checked)} />
        {label}
      </label>
    );
  return (
    <label className="hig hig-switch">
      <span style={{ minWidth: 200 }}>{label}</span>
      <button type="button" role="switch" aria-checked={on} aria-label={label} disabled={disabled} className="hig-switch__track" onClick={() => set(!on)}>
        <span className="hig-switch__thumb" />
      </button>
    </label>
  );
}

// ---------------- Segmented controls ----------------
export type SegmentedControlProps = { options: string[]; value?: string; disabled?: boolean; onChange?: (v: string) => void; label?: string; glass?: boolean };
export function SegmentedControl({ options, value, disabled, onChange, label = 'Lựa chọn', glass }: SegmentedControlProps) {
  const [sel, setSel] = useState(value ?? options[0]);
  return (
    <div className={`hig hig-seg${glass ? ' hig-seg--glass hig-glass' : ''}`} role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button
          key={o}
          type="button"
          role="radio"
          aria-checked={sel === o}
          disabled={disabled}
          className="hig-seg__item"
          onClick={() => {
            setSel(o);
            onChange?.(o);
          }}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

// ---------------- Sliders ----------------
export type SliderProps = { value?: number; min?: number; max?: number; step?: number; minIcon?: ReactNode; maxIcon?: ReactNode; label?: string; disabled?: boolean };
export function Slider({ value = 50, min = 0, max = 100, step = 1, minIcon = '🔈', maxIcon = '🔊', label = 'Âm lượng', disabled }: SliderProps) {
  const [v, setV] = useState(value);
  return (
    <div className="hig hig-slider">
      <span aria-hidden>{minIcon}</span>
      <input type="range" aria-label={label} min={min} max={max} step={step} value={v} disabled={disabled} onChange={(e) => setV(Number(e.target.value))} />
      <span aria-hidden>{maxIcon}</span>
    </div>
  );
}

// ---------------- Steppers ----------------
export type StepperProps = { value?: number; min?: number; max?: number; step?: number; label?: string };
export function Stepper({ value = 1, min = 0, max = 10, step = 1, label = 'Số lượng' }: StepperProps) {
  const [v, setV] = useState(value);
  return (
    <div className="hig" style={{ display: 'inline-flex', alignItems: 'center', gap: 16 }}>
      <span>
        {label}: <strong>{v}</strong>
      </span>
      <div className="hig-stepper" role="group" aria-label={label}>
        <button type="button" aria-label="Giảm" disabled={v - step < min} onClick={() => setV(v - step)}>
          −
        </button>
        <span className="hig-stepper__sep" />
        <button type="button" aria-label="Tăng" disabled={v + step > max} onClick={() => setV(v + step)}>
          +
        </button>
      </div>
    </div>
  );
}

// ---------------- Text fields ----------------
export type TextFieldProps = {
  label?: string;
  placeholder?: string;
  value?: string;
  hint?: string;
  error?: string;
  secure?: boolean;
  clearButton?: boolean;
  disabled?: boolean;
  grouped?: boolean;
};
export function TextField({ label, placeholder, value = '', hint, error, secure, clearButton = true, disabled, grouped = true }: TextFieldProps) {
  const [v, setV] = useState(value);
  const id = useId();
  return (
    <div className="hig hig-field">
      {label && (
        <label className="hig-field__label" htmlFor={id}>
          {label}
        </label>
      )}
      <div className={`hig-field__box${grouped ? ' hig-field__box--grouped' : ''}${error ? ' hig-field__box--error' : ''}`}>
        <input
          id={id}
          className="hig-field__input"
          type={secure ? 'password' : 'text'}
          placeholder={placeholder}
          value={v}
          disabled={disabled}
          aria-invalid={!!error}
          onChange={(e) => setV(e.target.value)}
        />
        {clearButton && v && !disabled && (
          <button type="button" className="hig-clear" aria-label="Xoá" onClick={() => setV('')}>
            ✕
          </button>
        )}
      </div>
      {(error || hint) && <span className={`hig-field__hint${error ? ' hig-field__hint--error' : ''}`}>{error ?? hint}</span>}
    </div>
  );
}

// ---------------- Text views ----------------
export type TextViewProps = { label?: string; value?: string; placeholder?: string; rows?: number; editable?: boolean };
export function TextView({ label = 'Ghi chú', value = '', placeholder, rows = 5, editable = true }: TextViewProps) {
  const id = useId();
  return (
    <div className="hig hig-field">
      <label className="hig-field__label" htmlFor={id}>
        {label}
      </label>
      <textarea
        id={id}
        className="hig-field__box hig-field__box--grouped hig-field__input"
        style={{ padding: '12px 16px', resize: 'vertical', lineHeight: 1.4 }}
        rows={rows}
        defaultValue={value}
        placeholder={placeholder}
        readOnly={!editable}
      />
    </div>
  );
}

// ---------------- Pop-up buttons ----------------
export type PopUpButtonProps = { label?: string; options: string[]; value?: string };
export function PopUpButton({ label, options, value }: PopUpButtonProps) {
  const [sel, setSel] = useState(value ?? options[0]);
  const { open, setOpen, close } = useToggle();
  const ref = useDismiss(open, close);
  return (
    <div className="hig" style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
      {label && <span>{label}</span>}
      <div className="hig-menu-anchor" ref={ref}>
        <button type="button" className="hig-btn hig-btn--gray hig-btn--medium" style={{ ['--tint' as string]: 'var(--hig-blue)' }} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {sel} <span aria-hidden>⌃⌄</span>
        </button>
        {open && <MenuList onClose={close} items={options.map((o) => ({ label: o, checked: o === sel, onSelect: () => setSel(o) }))} />}
      </div>
    </div>
  );
}

// ---------------- Pull-down buttons ----------------
export type PullDownButtonProps = { label: string; items: MenuItem[] };
export function PullDownButton({ label, items }: PullDownButtonProps) {
  const { open, setOpen, close } = useToggle();
  const ref = useDismiss(open, close);
  return (
    <div className="hig hig-menu-anchor" ref={ref}>
      <button type="button" className="hig-btn hig-btn--tinted hig-btn--medium" style={{ ['--tint' as string]: 'var(--hig-blue)' }} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        {label} <span aria-hidden>⌄</span>
      </button>
      {open && <MenuList items={items} onClose={close} />}
    </div>
  );
}

// ---------------- Combo boxes ----------------
export type ComboBoxProps = { label?: string; suggestions: string[]; value?: string; placeholder?: string };
export function ComboBox({ label = 'Cỡ chữ', suggestions, value = '', placeholder }: ComboBoxProps) {
  const [v, setV] = useState(value);
  const { open, setOpen, close } = useToggle();
  const ref = useDismiss(open, close);
  const id = useId();
  return (
    <div className="hig hig-field" style={{ maxWidth: 240 }}>
      <label className="hig-field__label" htmlFor={id}>
        {label}
      </label>
      <div className="hig-menu-anchor" ref={ref} style={{ display: 'block' }}>
        <div className="hig-field__box hig-field__box--grouped">
          <input id={id} className="hig-field__input" role="combobox" aria-expanded={open} value={v} placeholder={placeholder} onChange={(e) => setV(e.target.value)} onFocus={() => setOpen(true)} />
          <button type="button" aria-label="Hiện gợi ý" className="hig-btn hig-btn--plain hig-btn--small" style={{ ['--tint' as string]: 'var(--hig-blue)' }} onClick={() => setOpen(!open)}>
            ⌄
          </button>
        </div>
        {open && <MenuList onClose={close} style={{ width: '100%', minWidth: 0 }} items={suggestions.map((s) => ({ label: s, checked: s === v, onSelect: () => setV(s) }))} />}
      </div>
    </div>
  );
}

// ---------------- Color wells ----------------
export type ColorWellProps = { label?: string; value?: string };
export function ColorWell({ label = 'Màu chữ', value = '#007aff' }: ColorWellProps) {
  const [c, setC] = useState(value);
  return (
    <label className="hig hig-colorwell">
      <span className="hig-colorwell__ring">
        <span className="hig-colorwell__swatch" style={{ display: 'block', background: c }} />
        <input type="color" value={c} aria-label={label} onChange={(e) => setC(e.target.value)} />
      </span>
      {label}
      <code style={{ fontSize: 13, color: 'var(--hig-label-2)' }}>{c.toUpperCase()}</code>
    </label>
  );
}

// ---------------- Digit entry views ----------------
export type DigitEntryProps = { title?: string; length?: number; secure?: boolean };
export function DigitEntry({ title = 'Nhập mã gồm 6 số đã gửi tới điện thoại của bạn', length = 6, secure }: DigitEntryProps) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  return (
    <div className="hig" style={{ display: 'grid', gap: 16, justifyItems: 'center' }}>
      <span style={{ fontSize: 17, fontWeight: 600 }}>{title}</span>
      <div className="hig-digits" role="group" aria-label={title}>
        {Array.from({ length }, (_, i) => (
          <input
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            inputMode="numeric"
            type={secure ? 'password' : 'text'}
            maxLength={1}
            aria-label={`Số thứ ${i + 1}`}
            onChange={(e) => {
              e.target.value = e.target.value.replace(/\D/g, '');
              if (e.target.value) refs.current[i + 1]?.focus();
            }}
            onKeyDown={(e) => {
              if (e.key === 'Backspace' && !e.currentTarget.value) refs.current[i - 1]?.focus();
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ---------------- Disclosure controls ----------------
export type DisclosureProps = { label: string; children: ReactNode; defaultOpen?: boolean };
export function Disclosure({ label, children, defaultOpen }: DisclosureProps) {
  const [open, setOpen] = useState(!!defaultOpen);
  const id = useId();
  return (
    <div className="hig hig-disclosure">
      <button type="button" className="hig-disclosure__head" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <span className="hig-disclosure__chev" aria-hidden>
          ›
        </span>
        {label}
      </button>
      {open && (
        <div id={id} className="hig-disclosure__body">
          {children}
        </div>
      )}
    </div>
  );
}

// ---------------- Pickers ----------------
export type PickerProps = { options: string[]; value?: string; label?: string };
export function Picker({ options, value, label = 'Chọn giá trị' }: PickerProps) {
  const [sel, setSel] = useState(value ?? options[0]);
  const listRef = useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const i = options.indexOf(sel);
    listRef.current?.scrollTo({ top: i * 36 });
    // chi can cuon lan dau
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className="hig hig-wheel-wrap">
      <div
        className="hig-wheel"
        ref={listRef}
        role="listbox"
        aria-label={label}
        onScroll={(e) => {
          const i = Math.round(e.currentTarget.scrollTop / 36);
          if (options[i] && options[i] !== sel) setSel(options[i]);
        }}
      >
        {options.map((o, i) => (
          <button key={o} type="button" role="option" aria-selected={o === sel} className="hig-wheel__opt" onClick={() => listRef.current?.scrollTo({ top: i * 36, behavior: 'smooth' })}>
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

// ---------------- Token fields ----------------
export type TokenFieldProps = { label?: string; tokens?: string[]; placeholder?: string };
export function TokenField({ label = 'Đến', tokens: initial = [], placeholder = 'Thêm người nhận' }: TokenFieldProps) {
  const [tokens, setTokens] = useState(initial);
  const [text, setText] = useState('');
  const id = useId();
  return (
    <div className="hig hig-field" style={{ maxWidth: 420 }}>
      <div className="hig-field__box hig-field__box--grouped" style={{ flexWrap: 'wrap', padding: '6px 12px', gap: 6 }}>
        <label htmlFor={id} style={{ color: 'var(--hig-label-2)' }}>
          {label}:
        </label>
        {tokens.map((t) => (
          <span key={t} className="hig-token">
            {t}
            <button type="button" aria-label={`Xoá ${t}`} onClick={() => setTokens(tokens.filter((x) => x !== t))}>
              ✕
            </button>
          </span>
        ))}
        <input
          id={id}
          className="hig-field__input"
          style={{ minWidth: 120, padding: '6px 0' }}
          value={text}
          placeholder={tokens.length ? '' : placeholder}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if ((e.key === 'Enter' || e.key === ',') && text.trim()) {
              e.preventDefault();
              setTokens([...tokens, text.trim()]);
              setText('');
            } else if (e.key === 'Backspace' && !text) setTokens(tokens.slice(0, -1));
          }}
        />
      </div>
      <span className="hig-field__hint">Nhấn Enter hoặc dấu phẩy để tạo token.</span>
    </div>
  );
}

// ---------------- Virtual keyboards ----------------
export type VirtualKeyboardProps = { returnKey?: string; onKey?: (k: string) => void };
const ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
export function VirtualKeyboard({ returnKey = 'Tìm', onKey }: VirtualKeyboardProps) {
  const [text, setText] = useState('');
  const press = (k: string) => {
    onKey?.(k);
    setText((t) => (k === '⌫' ? t.slice(0, -1) : k === 'space' ? t + ' ' : k === 'return' ? '' : t + k));
  };
  return (
    <div className="hig" style={{ display: 'grid', gap: 12 }}>
      <div className="hig-field__box hig-field__box--grouped" style={{ width: 390 }} aria-live="polite">
        {text || <span style={{ color: 'var(--hig-label-3)' }}>Gõ bằng bàn phím bên dưới</span>}
      </div>
      <div className="hig-kb" role="group" aria-label="Bàn phím ảo">
        {ROWS.map((r, i) => (
          <div key={r} className="hig-kb__row">
            {i === 2 && (
              <button type="button" className="hig-kb__key hig-kb__key--wide" aria-label="Shift">
                ⇧
              </button>
            )}
            {[...r].map((k) => (
              <button key={k} type="button" className="hig-kb__key" onClick={() => press(k)}>
                {k}
              </button>
            ))}
            {i === 2 && (
              <button type="button" className="hig-kb__key hig-kb__key--wide" aria-label="Xoá" onClick={() => press('⌫')}>
                ⌫
              </button>
            )}
          </div>
        ))}
        <div className="hig-kb__row">
          <button type="button" className="hig-kb__key hig-kb__key--wide">
            123
          </button>
          <button type="button" className="hig-kb__key hig-kb__key--space" onClick={() => press('space')}>
            dấu cách
          </button>
          <button type="button" className="hig-kb__key hig-kb__key--return" onClick={() => press('return')}>
            {returnKey}
          </button>
        </div>
      </div>
    </div>
  );
}
