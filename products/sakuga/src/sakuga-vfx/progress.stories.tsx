import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-progress> duoc dinh nghia trong public/progress.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/Progress',
  component: SakugaDemo,
  args: {
    html: "<sakuga-progress demo label=\"Đang tải\"></sakuga-progress>",
    events: ["sakuga:done"],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Progress: Story = {};
