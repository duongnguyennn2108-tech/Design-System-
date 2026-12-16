import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-sortable></sakuga-sortable> duoc dinh nghia trong public/sortable.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/Sortable',
  component: SakugaDemo,
  args: {
    html: "<sakuga-sortable></sakuga-sortable>",
    events: ["reorder"],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sortable: Story = {};
