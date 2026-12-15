// Danh sach theme hien tren thanh cong cu Storybook.
// Them theme moi: tao file .css trong thu muc nay, import vao semantic.css, roi them 1 dong vao day.
export const themes = [
  { value: 'light', title: 'Sáng', icon: 'sun' },
  { value: 'dark', title: 'Tối', icon: 'moon' },
  { value: 'purple', title: 'Brand Purple', icon: 'paintbrush' },
] as const;

export type ThemeName = (typeof themes)[number]['value'];
export const defaultTheme: ThemeName = 'light';
