import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { SakugaToggle } from '../react';

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { SakugaToggle } from 'products/sakuga-vfx/src/react';\n\nexport function Example() {\n  return (\n    <SakugaToggle label=\"Thông báo\"\n      onChange={(e) => console.log(e.detail)}\n    />\n  );\n}";

const meta = {
  title: 'Sakuga VFX/Toggle',
  component: SakugaToggle,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-toggle>` (file `public/toggle.js`, nạp bằng thẻ script thường). Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    label: "Thông báo",
    onChange: fn()
  },
} satisfies Meta<typeof SakugaToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Toggle: Story = {};
