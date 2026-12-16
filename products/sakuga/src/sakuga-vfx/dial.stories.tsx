import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-dial> duoc dinh nghia trong public/dial.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/Dial',
  component: SakugaDemo,
  args: {
    html: "<sakuga-dial value=\"0.4\"></sakuga-dial>",
    events: ["change"],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Dial: Story = {};
