import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaPlayground } from './SakugaPlayground';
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

// Xem va sua HTML, CSS, bien mau ngay trong Storybook
export const Customize: Story = {
  name: 'Tùy chỉnh HTML/CSS',
  render: () => <SakugaPlayground tag="sakuga-input" html={"<sakuga-input label=\"Họ tên\" placeholder=\"Nhập gì đó\"></sakuga-input>"} />,
  parameters: { controls: { disable: true }, actions: { disable: true }, docs: { source: { code: "<sakuga-input label=\"Họ tên\" placeholder=\"Nhập gì đó\"></sakuga-input>", language: 'html' } } },
};
