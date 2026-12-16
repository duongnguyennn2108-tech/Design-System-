import type { Meta, StoryObj } from '@storybook/react-vite';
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
