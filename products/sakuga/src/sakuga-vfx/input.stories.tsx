import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-input> duoc dinh nghia trong public/input.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/Input',
  component: SakugaDemo,
  args: {
    html: "<sakuga-input label=\"Họ tên\" placeholder=\"Nhập gì đó\"></sakuga-input>",
    events: ["change"],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Input: Story = {};
