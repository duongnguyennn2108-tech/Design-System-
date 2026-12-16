import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-toggle> duoc dinh nghia trong public/toggle.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/Toggle',
  component: SakugaDemo,
  args: {
    html: "<sakuga-toggle label=\"Thông báo\"></sakuga-toggle>",
    events: ["change"],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Toggle: Story = {};
