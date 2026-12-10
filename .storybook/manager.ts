import '@fontsource/lexend-deca/400.css';
import '@fontsource/lexend-deca/500.css';
import '@fontsource/lexend-deca/600.css';
import '@fontsource/lexend-deca/700.css';
import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Design System của tôi',
    fontBase: '"Lexend Deca", sans-serif',
    colorPrimary: '#0768CF',
    colorSecondary: '#0768CF',
    appBg: '#F2F9FF',
  }),
});