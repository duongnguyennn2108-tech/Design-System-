// Danh sach Storybook rieng cua tung san pham. Dung chung cho main.ts (refs) va manager.tsx (dropdown).
// Khi chay may: dung localhost. Khi deploy: dat bien moi truong STORYBOOK_BRAND_A_URL, STORYBOOK_BRAND_B_URL.
const env = (typeof process !== 'undefined' ? process.env : {}) as Record<string, string | undefined>;

export const products = {
  'brand-a': { title: 'Brand A', url: env.STORYBOOK_BRAND_A_URL ?? 'http://localhost:6007' },
  'brand-b': { title: 'Brand B', url: env.STORYBOOK_BRAND_B_URL ?? 'http://localhost:6008' },
};
