import type { Meta, StoryObj } from '@storybook/react-vite';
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
