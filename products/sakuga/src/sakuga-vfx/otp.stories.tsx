import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-otp></sakuga-otp> duoc dinh nghia trong public/otp.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/OTP',
  component: SakugaDemo,
  args: {
    html: "<sakuga-otp></sakuga-otp>",
    events: ["complete"],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Otp: Story = {};
