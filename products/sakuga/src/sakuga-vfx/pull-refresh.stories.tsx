import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-pull-refresh></sakuga-pull-refresh> duoc dinh nghia trong public/pull-refresh.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/Pull to Refresh',
  component: SakugaDemo,
  args: {
    html: "<sakuga-pull-refresh></sakuga-pull-refresh>",
    events: ["refresh"],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PullRefresh: Story = {};
