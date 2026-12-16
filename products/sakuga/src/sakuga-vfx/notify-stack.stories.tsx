import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-notify-stack></sakuga-notify-stack> duoc dinh nghia trong public/notify-stack.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/Notify Stack',
  component: SakugaDemo,
  args: {
    html: "<sakuga-notify-stack></sakuga-notify-stack>",
    events: ["clear"],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NotifyStack: Story = {};
