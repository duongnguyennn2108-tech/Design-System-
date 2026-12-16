import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-swipe-deck></sakuga-swipe-deck> duoc dinh nghia trong public/swipe-deck.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/Swipe Deck',
  component: SakugaDemo,
  args: {
    html: "<sakuga-swipe-deck></sakuga-swipe-deck>",
    events: ["swipe"],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SwipeDeck: Story = {};
