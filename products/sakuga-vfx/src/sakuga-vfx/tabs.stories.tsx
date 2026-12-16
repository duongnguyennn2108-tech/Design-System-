import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-tabs> duoc dinh nghia trong public/tabs.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/Tabs',
  component: SakugaDemo,
  args: {
    html: "<sakuga-tabs label=\"Mục\"><option value=\"home\">Trang chủ</option><option value=\"profile\">Hồ sơ</option><option value=\"settings\">Cài đặt</option></sakuga-tabs>",
    events: ["change"],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Tabs: Story = {};
