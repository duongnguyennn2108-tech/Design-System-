import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-segmented> duoc dinh nghia trong public/segmented.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/Segmented',
  component: SakugaDemo,
  args: {
    html: "<sakuga-segmented options=\"Tất cả,FX,Genga,UI\"></sakuga-segmented>",
    events: ["change"],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Segmented: Story = {};
