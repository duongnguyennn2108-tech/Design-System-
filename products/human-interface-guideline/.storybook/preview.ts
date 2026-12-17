import '@fontsource/lexend-deca/400.css';
import '@fontsource/lexend-deca/600.css';
import { definePreview } from '@storybook/react-vite';
import addonDocs from '@storybook/addon-docs';
import addonA11y from '@storybook/addon-a11y';
// Token chung cua design system + token rieng cua Human Interface Guideline
import '../../../src/tokens/tokens.css';
import '../src/tokens.css';

export default definePreview({ addons: [addonDocs(), addonA11y()] });
