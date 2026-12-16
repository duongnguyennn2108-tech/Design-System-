import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-tooltip> duoc dinh nghia trong public/tooltip.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/Tooltip',
  component: SakugaDemo,
  args: {
    html: "<sakuga-tooltip text=\"Gợi ý hữu ích!\" label=\"Trợ giúp\"></sakuga-tooltip>",
    events: [],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Tooltip: Story = {};
