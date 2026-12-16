import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-copy> duoc dinh nghia trong public/copy.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/Copy',
  component: SakugaDemo,
  args: {
    html: "<sakuga-copy value=\"npm i sakuga-vfx\"></sakuga-copy>",
    events: ["copy"],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Copy: Story = {};
