import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-command></sakuga-command> duoc dinh nghia trong public/command.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/Command Palette',
  component: SakugaDemo,
  args: {
    html: "<sakuga-command></sakuga-command>",
    events: ["execute"],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Command: Story = {};
