import { defineMain } from '@storybook/react-vite/node';
import remarkGfm from 'remark-gfm';

import { products } from './products.ts';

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
  staticDirs: ["../public"],
});