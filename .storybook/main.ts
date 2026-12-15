import { defineMain } from '@storybook/react-vite/node';
import remarkGfm from 'remark-gfm';

// Cac Storybook rieng cua tung san pham, gop vao sidebar cua Storybook chinh.
// Khi chay may: dung localhost. Khi deploy: dat bien moi truong STORYBOOK_BRAND_A_URL, STORYBOOK_BRAND_B_URL.
const products = {
  'brand-a': { title: 'Brand A', url: process.env.STORYBOOK_BRAND_A_URL ?? 'http://localhost:6007' },
  'brand-b': { title: 'Brand B', url: process.env.STORYBOOK_BRAND_B_URL ?? 'http://localhost:6008' },
};

export default defineMain({
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    {
      name: "@storybook/addon-docs",
      // remark-gfm: cho phep dung bang (table) trong file .mdx
      options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } },
    },
    "@storybook/addon-themes"
  ],
  "framework": "@storybook/react-vite",
  refs: products,
});