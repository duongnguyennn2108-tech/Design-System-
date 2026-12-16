import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-button> duoc dinh nghia trong public/button.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/Button',
  component: SakugaDemo,
  args: {
    html: "<sakuga-button data-demo=\"primary\">Xác nhận</sakuga-button> <sakuga-button variant=\"secondary\">Huỷ</sakuga-button>",
    events: ["click"],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Button: Story = {};
