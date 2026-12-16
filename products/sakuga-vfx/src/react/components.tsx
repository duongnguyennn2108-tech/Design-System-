// React component cho 30 the <sakuga-*>. Can nap file public/<ten>.js bang the script thuong truoc khi dung.
// Su kien: handler nhan CustomEvent; doc e.detail. ref tro toi the <sakuga-*> de goi method (vd ref.current.done()).
import { createSakuga } from './createSakuga';
type H<D> = (e: CustomEvent<D>) => void;

export type SakugaAccordionProps = { heading?: string; open?: boolean; onToggle?: H<{ open: boolean }>; };
/** <sakuga-accordion>. Method qua ref: open(), close() */
export const SakugaAccordion = createSakuga<SakugaAccordionProps>('sakuga-accordion', { onToggle: 'toggle' }, 'SakugaAccordion');

export type SakugaAgentStatusProps = { state?: 'idle' | 'thinking' | 'tool' | 'streaming' | 'done'; onStateChange?: H<{ state: string }>; };
/** <sakuga-agent-status>. Method qua ref: runTurn() */
export const SakugaAgentStatus = createSakuga<SakugaAgentStatusProps>('sakuga-agent-status', { onStateChange: 'statechange' }, 'SakugaAgentStatus');

export type SakugaButtonProps = { variant?: 'primary' | 'secondary'; disabled?: boolean; type?: 'button' | 'submit'; onClick?: H<unknown>; };
/** <sakuga-button>. Method qua ref: done() */
export const SakugaButton = createSakuga<SakugaButtonProps>('sakuga-button', { onClick: 'click' }, 'SakugaButton');

export type SakugaCheckboxProps = { checked?: boolean; disabled?: boolean; value?: string; onChange?: H<unknown>; };
/** <sakuga-checkbox> */
export const SakugaCheckbox = createSakuga<SakugaCheckboxProps>('sakuga-checkbox', { onChange: 'change' }, 'SakugaCheckbox');

export type SakugaCommandProps = {  onExecute?: H<{ item: { id: string; label: string } }>; };
/** <sakuga-command>. Method qua ref: close() */
export const SakugaCommand = createSakuga<SakugaCommandProps>('sakuga-command', { onExecute: 'execute' }, 'SakugaCommand');

export type SakugaComposerProps = { placeholder?: string; onSend?: H<{ text: string }>; };
/** <sakuga-composer> */
export const SakugaComposer = createSakuga<SakugaComposerProps>('sakuga-composer', { onSend: 'send' }, 'SakugaComposer');

export type SakugaCopyProps = { value?: string; label?: string; onCopy?: H<{ value: string }>; };
/** <sakuga-copy> */
export const SakugaCopy = createSakuga<SakugaCopyProps>('sakuga-copy', { onCopy: 'copy' }, 'SakugaCopy');

export type SakugaDialProps = { /** 0 den 2 */ value?: number; onChange?: H<{ value: number }>; };
/** <sakuga-dial>. Method qua ref: simulateOverdrive() */
export const SakugaDial = createSakuga<SakugaDialProps>('sakuga-dial', { onChange: 'change' }, 'SakugaDial');

export type SakugaDialogProps = { heading?: string; open?: boolean; onOpen?: H<unknown>; onClose?: H<{ reason?: string }>; };
/** <sakuga-dialog>. Method qua ref: open(), close() */
export const SakugaDialog = createSakuga<SakugaDialogProps>('sakuga-dialog', { onOpen: 'open', onClose: 'close' }, 'SakugaDialog');

export type SakugaDropzoneProps = { label?: string; accept?: string; onChange?: H<{ name: string }>; };
/** <sakuga-dropzone>. Method qua ref: reset() */
export const SakugaDropzone = createSakuga<SakugaDropzoneProps>('sakuga-dropzone', { onChange: 'change' }, 'SakugaDropzone');

export type SakugaHoldButtonProps = { label?: string; doneLabel?: string; onConfirm?: H<unknown>; };
/** <sakuga-hold-button>. Method qua ref: reset() */
export const SakugaHoldButton = createSakuga<SakugaHoldButtonProps>('sakuga-hold-button', { onConfirm: 'confirm' }, 'SakugaHoldButton');

export type SakugaInputProps = { label?: string; placeholder?: string; value?: string; disabled?: boolean; type?: 'text' | 'email' | 'search' | 'url' | 'tel' | 'password'; onChange?: H<unknown>; onInput?: H<unknown>; };
/** <sakuga-input> */
export const SakugaInput = createSakuga<SakugaInputProps>('sakuga-input', { onChange: 'change', onInput: 'input' }, 'SakugaInput');

export type SakugaNotifyStackProps = {  onClear?: H<unknown>; };
/** <sakuga-notify-stack>. Method qua ref: incoming(text), clearAll() */
export const SakugaNotifyStack = createSakuga<SakugaNotifyStackProps>('sakuga-notify-stack', { onClear: 'clear' }, 'SakugaNotifyStack');

export type SakugaOtpProps = {  onComplete?: H<{ code: string }>; };
/** <sakuga-otp>. Method qua ref: clearAll() */
export const SakugaOtp = createSakuga<SakugaOtpProps>('sakuga-otp', { onComplete: 'complete' }, 'SakugaOtp');

export type SakugaPopoverProps = { label?: string; onAction?: H<{ action: string }>; onToggle?: H<{ open: boolean }>; };
/** <sakuga-popover>. Method qua ref: open(), close() */
export const SakugaPopover = createSakuga<SakugaPopoverProps>('sakuga-popover', { onAction: 'action', onToggle: 'toggle' }, 'SakugaPopover');

export type SakugaProgressProps = { label?: string; value?: number; /** Chi de demo, khong dung khi ship */ demo?: boolean; onDone?: H<unknown>; };
/** <sakuga-progress>. Method qua ref: set(n), reset() */
export const SakugaProgress = createSakuga<SakugaProgressProps>('sakuga-progress', { onDone: 'sakuga:done' }, 'SakugaProgress');

export type SakugaPullRefreshProps = {  onRefresh?: H<{ count: number }>; };
/** <sakuga-pull-refresh> */
export const SakugaPullRefresh = createSakuga<SakugaPullRefreshProps>('sakuga-pull-refresh', { onRefresh: 'refresh' }, 'SakugaPullRefresh');

export type SakugaRadioProps = { label?: string; value?: string; disabled?: boolean; onChange?: H<unknown>; };
/** <sakuga-radio> */
export const SakugaRadio = createSakuga<SakugaRadioProps>('sakuga-radio', { onChange: 'change' }, 'SakugaRadio');

export type SakugaRatingProps = { label?: string; /** 0 den 5 */ value?: number; disabled?: boolean; onChange?: H<unknown>; };
/** <sakuga-rating>. Method qua ref: set(n) */
export const SakugaRating = createSakuga<SakugaRatingProps>('sakuga-rating', { onChange: 'change' }, 'SakugaRating');

export type SakugaSegmentedProps = { /** Danh sach ngan cach bang dau phay */ options?: string; value?: string; onChange?: H<{ index: number; value: string }>; };
/** <sakuga-segmented> */
export const SakugaSegmented = createSakuga<SakugaSegmentedProps>('sakuga-segmented', { onChange: 'change' }, 'SakugaSegmented');

export type SakugaSelectProps = { placeholder?: string; value?: string; onChange?: H<{ value: string }>; };
/** <sakuga-select>. Method qua ref: close() */
export const SakugaSelect = createSakuga<SakugaSelectProps>('sakuga-select', { onChange: 'change' }, 'SakugaSelect');

export type SakugaSliderProps = { label?: string; value?: number; min?: number; max?: number; step?: number; unit?: string; disabled?: boolean; onChange?: H<unknown>; onInput?: H<unknown>; };
/** <sakuga-slider> */
export const SakugaSlider = createSakuga<SakugaSliderProps>('sakuga-slider', { onChange: 'change', onInput: 'input' }, 'SakugaSlider');

export type SakugaSortableProps = {  onReorder?: H<{ items: string[]; from: number; to: number }>; };
/** <sakuga-sortable> */
export const SakugaSortable = createSakuga<SakugaSortableProps>('sakuga-sortable', { onReorder: 'reorder' }, 'SakugaSortable');

export type SakugaStarRatingProps = { /** 0 den 5 */ value?: number; onChange?: H<{ value: number }>; };
/** <sakuga-star-rating> */
export const SakugaStarRating = createSakuga<SakugaStarRatingProps>('sakuga-star-rating', { onChange: 'change' }, 'SakugaStarRating');

export type SakugaStepperProps = { value?: number; min?: number; max?: number; onChange?: H<{ value: number; prev: number }>; };
/** <sakuga-stepper> */
export const SakugaStepper = createSakuga<SakugaStepperProps>('sakuga-stepper', { onChange: 'change' }, 'SakugaStepper');

export type SakugaSwipeDeckProps = {  onSwipe?: H<{ dir: number; index: number; card: unknown }>; };
/** <sakuga-swipe-deck> */
export const SakugaSwipeDeck = createSakuga<SakugaSwipeDeckProps>('sakuga-swipe-deck', { onSwipe: 'swipe' }, 'SakugaSwipeDeck');

export type SakugaTabsProps = { label?: string; selected?: number; onChange?: H<{ index: number; value: string; label: string }>; };
/** <sakuga-tabs> */
export const SakugaTabs = createSakuga<SakugaTabsProps>('sakuga-tabs', { onChange: 'change' }, 'SakugaTabs');

export type SakugaToastProps = { /** Thoi gian hien, giay (mac dinh 2.6) */ duration?: number;  };
/** <sakuga-toast>. Method qua ref: show(text), hide() */
export const SakugaToast = createSakuga<SakugaToastProps>('sakuga-toast', {  }, 'SakugaToast');

export type SakugaToggleProps = { label?: string; checked?: boolean; disabled?: boolean; value?: string; onChange?: H<unknown>; };
/** <sakuga-toggle> */
export const SakugaToggle = createSakuga<SakugaToggleProps>('sakuga-toggle', { onChange: 'change' }, 'SakugaToggle');

export type SakugaTooltipProps = { text?: string; label?: string;  };
/** <sakuga-tooltip>. Method qua ref: show(), hide() */
export const SakugaTooltip = createSakuga<SakugaTooltipProps>('sakuga-tooltip', {  }, 'SakugaTooltip');
