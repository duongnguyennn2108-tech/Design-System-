// Danh sach Storybook rieng cua tung san pham. Dung chung cho main.ts (refs) va manager.tsx (dropdown).
// Khi chay may: dung localhost. Khi deploy: dat bien moi truong STORYBOOK_SAKUGA_VFX_URL, STORYBOOK_HUMAN_INTERFACE_GUIDELINE_URL.
const env = (typeof process !== 'undefined' ? process.env : {}) as Record<string, string | undefined>;

export const products = {
  'sakuga-vfx': { title: 'Sakuga VFX', url: env.STORYBOOK_SAKUGA_VFX_URL ?? 'http://localhost:6007' },
  'human-interface-guideline': { title: 'Human Interface Guideline', url: env.STORYBOOK_HUMAN_INTERFACE_GUIDELINE_URL ?? 'http://localhost:6008' },
};
