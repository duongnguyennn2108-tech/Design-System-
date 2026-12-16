import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaPlayground } from './SakugaPlayground';
import { fn } from 'storybook/test';
import { SakugaTabs } from '../react';

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { SakugaTabs } from 'products/sakuga-vfx/src/react';\n\nexport function Example() {\n  return (\n    <SakugaTabs label=\"Mục\"\n      onChange={(e) => console.log(e.detail)}\n    >\n      <option value=\"home\">Trang chủ</option>\n      <option value=\"profile\">Hồ sơ</option>\n    </SakugaTabs>\n  );\n}";

const meta = {
  title: 'Sakuga VFX/Tabs',
  component: SakugaTabs,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-tabs>` (file `public/tabs.js`, nạp bằng thẻ script thường). Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    label: "Mục",
    onChange: fn()
  },
  render: (args) => <SakugaTabs {...args}><option value="home">Trang chủ</option><option value="profile">Hồ sơ</option></SakugaTabs>,
} satisfies Meta<typeof SakugaTabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Tabs: Story = {};

// Xem va sua HTML, CSS, bien mau ngay trong Storybook
export const Customize: Story = {
  name: 'Tùy chỉnh HTML/CSS',
  render: () => <SakugaPlayground tag="sakuga-tabs" html={"<sakuga-tabs label=\"Mục\"><option value=\"home\">Trang chủ</option><option value=\"profile\">Hồ sơ</option><option value=\"settings\">Cài đặt</option></sakuga-tabs>"} />,
  parameters: { controls: { disable: true }, actions: { disable: true }, docs: { source: { code: "<sakuga-tabs label=\"Mục\"><option value=\"home\">Trang chủ</option><option value=\"profile\">Hồ sơ</option><option value=\"settings\">Cài đặt</option></sakuga-tabs>", language: 'html' } } },
};
