import React, { useState, type ReactNode } from 'react';
import { Button, Slider, Toggle } from './controls';
import { List } from './content';
import { artOf } from './content';
import './hig.css';

/** Khung iPhone don gian de dat cac lop trinh bay (alert, sheet...). */
export function DeviceFrame({ children, background }: { children?: ReactNode; background?: ReactNode }) {
  return (
    <div className="hig hig-device">
      {background ?? (
        <div style={{ padding: '60px 20px' }}>
          <div className="hig-label--largeTitle">Ghi chú</div>
          <List rows={[{ title: 'Họp nhóm thiết kế', detail: '9:00' }, { title: 'Danh sách mua sắm', detail: 'Hôm qua' }, { title: 'Ý tưởng app', detail: 'T2' }]} />
        </div>
      )}
      {children}
    </div>
  );
}

// ---------------- Alerts ----------------
export type AlertAction = { label: string; style?: 'default' | 'cancel' | 'destructive'; preferred?: boolean };
export type AlertProps = { title: string; message?: string; actions: AlertAction[] };
export function Alert({ title, message, actions }: AlertProps) {
  const [open, setOpen] = useState(true);
  return (
    <DeviceFrame>
      {open ? (
        <>
          <div className="hig-scrim" />
          <div role="alertdialog" aria-modal="true" aria-labelledby="hig-alert-title" className="hig-alert" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
            <div className="hig-alert__body">
              <div id="hig-alert-title" className="hig-alert__title">
                {title}
              </div>
              {message && <div className="hig-alert__msg">{message}</div>}
            </div>
            <div className={`hig-alert__actions${actions.length > 2 ? ' hig-alert__actions--stack' : ''}`}>
              {actions.map((a) => (
                <button key={a.label} type="button" className={`${a.preferred || a.style === 'cancel' ? 'is-preferred' : ''} ${a.style === 'destructive' ? 'is-destructive' : ''}`} onClick={() => setOpen(false)}>
                  {a.label}
                </button>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div style={{ position: 'absolute', bottom: 40, left: 0, right: 0, textAlign: 'center' }}>
          <Button onClick={() => setOpen(true)}>Hiện lại cảnh báo</Button>
        </div>
      )}
    </DeviceFrame>
  );
}

// ---------------- Action sheets ----------------
export type ActionSheetProps = { title?: string; actions: AlertAction[] };
export function ActionSheet({ title, actions }: ActionSheetProps) {
  const [open, setOpen] = useState(true);
  const main = actions.filter((a) => a.style !== 'cancel');
  const cancel = actions.find((a) => a.style === 'cancel') ?? { label: 'Huỷ' };
  return (
    <DeviceFrame>
      {open ? (
        <>
          <div className="hig-scrim" onClick={() => setOpen(false)} />
          <div className="hig-actionsheet" role="dialog" aria-label={title ?? 'Tác vụ'}>
            <div className="hig-actionsheet__group">
              {title && <div className="hig-actionsheet__title">{title}</div>}
              {main.map((a) => (
                <button key={a.label} type="button" className={a.style === 'destructive' ? 'is-destructive' : ''} onClick={() => setOpen(false)}>
                  {a.label}
                </button>
              ))}
            </div>
            <button type="button" className="is-cancel" onClick={() => setOpen(false)}>
              {cancel.label}
            </button>
          </div>
        </>
      ) : (
        <div style={{ position: 'absolute', bottom: 40, left: 0, right: 0, textAlign: 'center' }}>
          <Button variant="tinted" role="destructive" onClick={() => setOpen(true)}>
            Xoá ghi chú
          </Button>
        </div>
      )}
    </DeviceFrame>
  );
}

// ---------------- Sheets ----------------
export type SheetProps = { title?: string; detent?: 'medium' | 'large'; children?: ReactNode };
export function Sheet({ title = 'Ghi chú mới', detent = 'medium', children }: SheetProps) {
  const [d, setD] = useState(detent);
  const [open, setOpen] = useState(true);
  return (
    <DeviceFrame>
      {open ? (
        <>
          <div className="hig-scrim" style={{ opacity: d === 'large' ? 1 : 0.4 }} />
          <div className="hig-sheet" role="dialog" aria-modal="true" aria-label={title} style={{ height: d === 'large' ? '92%' : '50%' }}>
            <button type="button" className="hig-sheet__grabber" aria-label={d === 'large' ? 'Thu nhỏ' : 'Mở rộng'} onClick={() => setD(d === 'large' ? 'medium' : 'large')} />
            <div className="hig-sheet__head">
              <button type="button" className="hig-btn hig-btn--plain hig-btn--small" style={{ ['--tint' as string]: 'var(--hig-blue)', fontWeight: 400, fontSize: 17 }} onClick={() => setOpen(false)}>
                Huỷ
              </button>
              <span>{title}</span>
              <button type="button" className="hig-btn hig-btn--plain hig-btn--small" style={{ ['--tint' as string]: 'var(--hig-blue)', fontSize: 17 }} onClick={() => setOpen(false)}>
                Xong
              </button>
            </div>
            {children ?? <p style={{ color: 'var(--hig-label-2)' }}>Kéo thanh nhỏ ở trên (hoặc bấm vào) để đổi giữa nửa màn hình và toàn màn hình.</p>}
          </div>
        </>
      ) : (
        <div style={{ position: 'absolute', bottom: 40, left: 0, right: 0, textAlign: 'center' }}>
          <Button onClick={() => setOpen(true)}>Mở sheet</Button>
        </div>
      )}
    </DeviceFrame>
  );
}

// ---------------- Popovers ----------------
export type PopoverProps = { title?: string; children?: ReactNode };
export function Popover({ title = 'Định dạng', children }: PopoverProps) {
  const [open, setOpen] = useState(true);
  return (
    <div className="hig" style={{ position: 'relative', width: 420, height: 320, padding: 16, background: 'var(--hig-bg-grouped)', borderRadius: 16 }}>
      <Button variant="gray" onClick={() => setOpen(!open)}>
        Aa {title}
      </Button>
      {open && (
        <div className="hig-popover" role="dialog" aria-label={title} style={{ top: 62, left: 16 }}>
          <span className="hig-popover__arrow" />
          <div style={{ fontWeight: 600, marginBottom: 12 }}>{title}</div>
          {children ?? (
            <div style={{ display: 'grid', gap: 14 }}>
              <Slider minIcon="A" maxIcon="A" label="Cỡ chữ" />
              <Toggle label="Chữ đậm" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ---------------- Activity views ----------------
export type ActivityViewProps = { item?: string };
export function ActivityView({ item = 'Báo cáo quý 3.pdf' }: ActivityViewProps) {
  const people = ['An', 'Bình', 'Chi', 'Dũng'];
  const apps: [string, string][] = [
    ['AirDrop', '◎'],
    ['Tin nhắn', '💬'],
    ['Mail', '✉︎'],
    ['Ghi chú', '✎'],
  ];
  const actions = ['Sao chép', 'Lưu vào Tệp', 'In', 'Thêm vào Mục ưa thích'];
  return (
    <DeviceFrame>
      <div className="hig-scrim" />
      <div className="hig-activity" role="dialog" aria-label="Chia sẻ" style={{ position: 'absolute', bottom: 0 }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', paddingBottom: 12, borderBottom: '0.5px solid var(--hig-separator)' }}>
          <span style={{ width: 44, height: 44, borderRadius: 8, background: artOf(5) }} aria-hidden />
          <div>
            <div style={{ fontWeight: 600, fontSize: 15 }}>{item}</div>
            <div style={{ fontSize: 13, color: 'var(--hig-label-2)' }}>Tài liệu PDF · 2,4 MB</div>
          </div>
        </div>
        <div className="hig-activity__row">
          {people.map((p, i) => (
            <button key={p} type="button" className="hig-activity__target hig-activity__target--person">
              <span style={{ background: artOf(i) }}>{p[0]}</span>
              <span>{p}</span>
            </button>
          ))}
        </div>
        <div className="hig-activity__row" style={{ borderTop: '0.5px solid var(--hig-separator)' }}>
          {apps.map(([n, g], i) => (
            <button key={n} type="button" className="hig-activity__target">
              <span style={{ background: artOf(i + 4) }}>{g}</span>
              <span>{n}</span>
            </button>
          ))}
        </div>
        <ul className="hig-list" style={{ width: '100%' }}>
          {actions.map((a) => (
            <li key={a} className="hig-list__row hig-list__row--button">
              {a}
            </li>
          ))}
        </ul>
      </div>
    </DeviceFrame>
  );
}

// ---------------- Modality ----------------
export function Modality() {
  const [open, setOpen] = useState(false);
  return (
    <DeviceFrame>
      <div style={{ position: 'absolute', bottom: 40, left: 0, right: 0, textAlign: 'center' }}>
        <Button onClick={() => setOpen(true)}>Bắt đầu tác vụ riêng</Button>
      </div>
      {open && (
        <div className="hig-sheet" role="dialog" aria-modal="true" aria-label="Tác vụ riêng" style={{ height: '92%' }}>
          <div className="hig-sheet__head">
            <button type="button" className="hig-btn hig-btn--plain hig-btn--small" style={{ ['--tint' as string]: 'var(--hig-blue)', fontWeight: 400, fontSize: 17 }} onClick={() => setOpen(false)}>
              Huỷ
            </button>
            <span>Tác vụ riêng</span>
            <button type="button" className="hig-btn hig-btn--plain hig-btn--small" style={{ ['--tint' as string]: 'var(--hig-blue)', fontSize: 17 }} onClick={() => setOpen(false)}>
              Xong
            </button>
          </div>
          <p>Chế độ modal tách một tác vụ ngắn, có điểm kết thúc rõ ràng, khỏi luồng chính. Luôn có cách thoát rõ ràng (Huỷ / Xong).</p>
        </div>
      )}
    </DeviceFrame>
  );
}

// ---------------- Panels ----------------
export type PanelProps = { title?: string; style?: 'standard' | 'hud' };
export function Panel({ title = 'Phông chữ', style = 'standard' }: PanelProps) {
  return (
    <div className={`hig hig-panel${style === 'hud' ? ' hig-panel--hud' : ''}`} role="dialog" aria-label={title}>
      <div className="hig-panel__title">
        <span className="hig-traffic" style={{ position: 'absolute', left: 8, transform: 'scale(0.75)' }} aria-hidden>
          <span />
        </span>
        {title}
      </div>
      <div className="hig-panel__body">
        <Slider minIcon="A" maxIcon="A" label="Cỡ chữ" />
        <Toggle style="checkbox" label="Gạch chân" />
        <Toggle style="checkbox" label="Chữ nghiêng" checked />
      </div>
    </div>
  );
}

// ---------------- Windows ----------------
export type WindowProps = { title?: string; active?: boolean; children?: ReactNode };
export function Window({ title = 'Design System', active = true, children }: WindowProps) {
  return (
    <div className={`hig hig-window${active ? '' : ' hig-window--inactive'}`} role="region" aria-label={`Cửa sổ ${title}`}>
      <div className="hig-window__titlebar">
        <span className="hig-traffic" aria-hidden>
          <span />
          <span />
          <span />
        </span>
        {title}
      </div>
      <div style={{ padding: 20, minHeight: 180, fontSize: 13 }}>{children ?? 'Nội dung cửa sổ. Cửa sổ đang dùng có đèn đỏ/vàng/xanh, cửa sổ phía sau thì xám.'}</div>
    </div>
  );
}
