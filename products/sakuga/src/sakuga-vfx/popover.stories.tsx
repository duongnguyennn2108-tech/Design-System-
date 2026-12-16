import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-popover> duoc dinh nghia trong public/popover.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/Popover',
  component: SakugaDemo,
  args: {
    html: "<sakuga-popover label=\"Thao tác\"></sakuga-popover>",
    events: ["action", "toggle"],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Popover: Story = {};
