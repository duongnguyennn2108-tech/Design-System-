import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-rating> duoc dinh nghia trong public/rating.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/Rating',
  component: SakugaDemo,
  args: {
    html: "<sakuga-rating label=\"Đánh giá\"></sakuga-rating>",
    events: ["change"],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Rating: Story = {};
