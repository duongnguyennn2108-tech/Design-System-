import '@fontsource/lexend-deca/400.css';
import '@fontsource/lexend-deca/600.css';
import { definePreview } from '@storybook/react-vite';
import addonDocs from '@storybook/addon-docs';
import addonA11y from '@storybook/addon-a11y';
// Token chung cua design system + token rieng cua Human Interface Guideline
import '../../../src/tokens/tokens.css';
import '../src/tokens.css';
import '../src/hig/hig.css';

// Do dam cua Liquid Glass, giong thanh truot Clear/Tinted trong Cai dat cua iOS 27
const GLASS = { clear: '0.18', regular: '0.42', tinted: '0.78' } as const;

export default definePreview({
  addons: [addonDocs(), addonA11y()],
  globalTypes: {
    glass: {
      description: 'Độ đậm của Liquid Glass (iOS 27)',
      toolbar: {
        title: 'Glass',
        icon: 'contrast',
        items: [
          { value: 'clear', title: 'Clear (trong)' },
          { value: 'regular', title: 'Mặc định' },
          { value: 'tinted', title: 'Tinted (mờ, dễ đọc)' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { glass: 'regular' },
  decorators: [
    (Story, { globals }) => {
      document.documentElement.style.setProperty('--hig-glass-tint', GLASS[(globals.glass as keyof typeof GLASS) ?? 'regular'] ?? GLASS.regular);
      return Story();
    },
  ],
});
