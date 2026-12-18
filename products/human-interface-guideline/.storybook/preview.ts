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

export default definePreview({
  addons: [addonDocs(), addonA11y()],
  // Nut "Liquid Glass" tren thanh cong cu: xem moi component o giao dien kinh iOS 26/27
  globalTypes: {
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
  },
  initialGlobals: { glass: 'off' },
  decorators: [
    (Story, ctx) => {
      const mode = (ctx.globals.glass ?? 'off') as GlassMode;
      // Story tu dung san khau kinh rieng (parameters.glass = 'self') thi bo qua
      if (mode === 'off' || ctx.parameters.glass === 'self') return createElement(Story);
      return createElement(GlassStage, { mode, children: createElement(Story) });
    },
  ],
});
