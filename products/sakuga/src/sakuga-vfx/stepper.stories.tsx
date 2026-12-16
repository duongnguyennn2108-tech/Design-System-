import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-stepper> duoc dinh nghia trong public/stepper.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/Stepper',
  component: SakugaDemo,
  args: {
    html: "<sakuga-stepper value=\"4\" min=\"0\" max=\"99\"></sakuga-stepper>",
    events: ["change"],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Stepper: Story = {};
