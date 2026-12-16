import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-star-rating></sakuga-star-rating> duoc dinh nghia trong public/star-rating.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/Star Rating',
  component: SakugaDemo,
  args: {
    html: "<sakuga-star-rating></sakuga-star-rating>",
    events: ["change"],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const StarRating: Story = {};
