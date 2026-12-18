import '@fontsource/lexend-deca/400.css';
import '@fontsource/lexend-deca/600.css';
import { createElement } from 'react';
import { definePreview } from '@storybook/react-vite';
import addonDocs from '@storybook/addon-docs';
import addonA11y from '@storybook/addon-a11y';
// Token chung cua design system + token rieng cua Human Interface Guideline
import '../../../src/tokens/tokens.css';
import '../src/tokens.css';
import { GlassStage, type GlassMode } from '../src/hig/glass';

// Do dam cua kinh, giong thanh truot Clear / Tinted trong Cai dat cua iOS 27
const TINT = { clear: '0.1', regular: '0.22', tinted: '0.6' } as const;

export default definePreview({
  addons: [addonDocs(), addonA11y()],
  globalTypes: {
    // Nut "Liquid Glass": xem moi component o giao dien kinh iOS 26/27
    glass: {
      description: 'Liquid Glass (iOS 26/27)',
      toolbar: {
        title: 'Liquid Glass',
        icon: 'mirror',
        items: [
          { value: 'off', title: 'Tắt Liquid Glass' },
          { value: 'light', title: 'Liquid Glass – nền sáng' },
          { value: 'dark', title: 'Liquid Glass – nền tối' },
        ],
        dynamicTitle: true,
      },
    },
    // Nut "Do dam kinh": Clear / Mac dinh / Tinted (iOS 27)
    glassTint: {
      description: 'Độ đậm kính (iOS 27)',
      toolbar: {
        title: 'Độ đậm kính',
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
  initialGlobals: { glass: 'off', glassTint: 'regular' },
  decorators: [
    (Story, ctx) => {
      const tint = TINT[(ctx.globals.glassTint as keyof typeof TINT) ?? 'regular'] ?? TINT.regular;
      document.documentElement.style.setProperty('--hig-glass-tint', tint);
      const mode = (ctx.globals.glass ?? 'off') as GlassMode;
      // Story tu dung san khau kinh rieng (parameters.glass = 'self') thi bo qua
      if (mode === 'off' || ctx.parameters.glass === 'self') return createElement(Story);
      return createElement(GlassStage, { mode, children: createElement(Story) });
    },
  ],
});
