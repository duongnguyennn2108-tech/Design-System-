import '@fontsource/lexend-deca/400.css';
import '@fontsource/lexend-deca/500.css';
import '@fontsource/lexend-deca/600.css';
import '@fontsource/lexend-deca/700.css';
import { definePreview } from '@storybook/react-vite';
import { addons } from 'storybook/preview-api';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import '../src/tokens/tokens.css';
import { themes, defaultTheme } from '../src/tokens/themes';

// Gan data-theme len <html> de ca trang story lan trang docs (.mdx) deu doi theme.
const applyTheme = (theme?: string) => {
  document.documentElement.setAttribute('data-theme', theme || defaultTheme);
};
const channel = addons.getChannel();
const onGlobals = ({ globals }: { globals?: Record<string, unknown> }) => applyTheme(globals?.theme as string);
channel.on('setGlobals', onGlobals);
channel.on('globalsUpdated', onGlobals);

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  // Nut doi theme tren thanh cong cu (top navigation)
  globalTypes: {
    theme: {
      description: 'Đổi theme',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: themes.map(({ value, title, icon }) => ({ value, title, icon })),
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: defaultTheme },
  decorators: [
    (Story, { globals }) => {
      applyTheme(globals.theme as string);
      return <Story />;
    },
  ],
});
