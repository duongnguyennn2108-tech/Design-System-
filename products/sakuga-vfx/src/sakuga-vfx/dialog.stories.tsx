import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-dialog> duoc dinh nghia trong public/dialog.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/Dialog',
  component: SakugaDemo,
  args: {
    html: "<sakuga-dialog heading=\"Triển khai bản phát hành?\"></sakuga-dialog>",
    events: ["open", "close"],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Dialog: Story = {};
