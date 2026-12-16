import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { SakugaInput } from '../react';

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { SakugaInput } from 'products/sakuga-vfx/src/react';\n\nexport function Example() {\n  return (\n    <SakugaInput label=\"Họ tên\" placeholder=\"Nhập gì đó\"\n      onChange={(e) => console.log(e.detail)}\n    />\n  );\n}";

const meta = {
  title: 'Sakuga VFX/Input',
  component: SakugaInput,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-input>` (file `public/input.js`, nạp bằng thẻ script thường). Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    label: "Họ tên",
    placeholder: "Nhập gì đó",
    onChange: fn(),
    onInput: fn()
  },
} satisfies Meta<typeof SakugaInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Input: Story = {};
