import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-slider> duoc dinh nghia trong public/slider.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/Slider',
  component: SakugaDemo,
  args: {
    html: "<sakuga-slider value=\"30\" label=\"Âm lượng\"></sakuga-slider>",
    events: ["change"],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Slider: Story = {};
