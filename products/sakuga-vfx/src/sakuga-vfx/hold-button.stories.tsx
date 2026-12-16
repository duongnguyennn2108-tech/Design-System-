import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-hold-button> duoc dinh nghia trong public/hold-button.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/Hold Button',
  component: SakugaDemo,
  args: {
    html: "<sakuga-hold-button label=\"Giữ để triển khai\" done-label=\"Đã triển khai\"></sakuga-hold-button>",
    events: ["confirm"],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const HoldButton: Story = {};
