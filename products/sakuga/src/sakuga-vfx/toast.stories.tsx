import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-button> duoc dinh nghia trong public/toast.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/Toast',
  component: SakugaDemo,
  args: {
    html: "<sakuga-button variant=\"secondary\" data-demo=\"save\">Lưu</sakuga-button> <sakuga-toast></sakuga-toast>",
    events: [],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Toast: Story = {};
