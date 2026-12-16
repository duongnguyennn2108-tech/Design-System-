import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-select> duoc dinh nghia trong public/select.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/Select',
  component: SakugaDemo,
  args: {
    html: "<sakuga-select placeholder=\"Chọn model\"><option value=\"flash\">Flash</option><option value=\"pro\">Pro</option><option value=\"ultra\">Ultra</option></sakuga-select>",
    events: ["change"],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Select: Story = {};
