import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaPlayground } from './SakugaPlayground';
import { fn } from 'storybook/test';
import { SakugaSegmented } from '../react';

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { SakugaSegmented } from 'products/sakuga-vfx/src/react';\n\nexport function Example() {\n  return (\n    <SakugaSegmented options=\"Tất cả,FX,Genga,UI\"\n      onChange={(e) => console.log(e.detail)}\n    />\n  );\n}";

const meta = {
  title: 'Sakuga VFX/Segmented',
  component: SakugaSegmented,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-segmented>` (file `public/segmented.js`, nạp bằng thẻ script thường). Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    options: "Tất cả,FX,Genga,UI",
    onChange: fn()
  },
} satisfies Meta<typeof SakugaSegmented>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Segmented: Story = {};

// Xem va sua HTML, CSS, bien mau ngay trong Storybook
export const Customize: Story = {
  name: 'Tùy chỉnh HTML/CSS',
  render: () => <SakugaPlayground tag="sakuga-segmented" html={"<sakuga-segmented options=\"Tất cả,FX,Genga,UI\"></sakuga-segmented>"} />,
  parameters: { controls: { disable: true }, actions: { disable: true }, docs: { source: { code: "<sakuga-segmented options=\"Tất cả,FX,Genga,UI\"></sakuga-segmented>", language: 'html' } } },
};
