import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-radio> duoc dinh nghia trong public/radio.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/Radio',
  component: SakugaDemo,
  args: {
    html: "<sakuga-radio label=\"Gói\"><option value=\"a\" selected>Gói A</option><option value=\"b\">Gói B</option></sakuga-radio>",
    events: ["change"],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Radio: Story = {};
