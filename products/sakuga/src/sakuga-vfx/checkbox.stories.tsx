import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-checkbox>Ghi> duoc dinh nghia trong public/checkbox.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/Checkbox',
  component: SakugaDemo,
  args: {
    html: "<sakuga-checkbox>Ghi nhớ đăng nhập</sakuga-checkbox>",
    events: ["change"],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Checkbox: Story = {};
