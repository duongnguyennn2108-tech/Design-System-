import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaPlayground } from './SakugaPlayground';
import { fn } from 'storybook/test';
import { SakugaCheckbox } from '../react';

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { SakugaCheckbox } from 'products/sakuga-vfx/src/react';\n\nexport function Example() {\n  return (\n    <SakugaCheckbox\n      onChange={(e) => console.log(e.detail)}\n    >\n      Ghi nhớ đăng nhập\n    </SakugaCheckbox>\n  );\n}";

const meta = {
  title: 'Sakuga VFX/Checkbox',
  component: SakugaCheckbox,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-checkbox>` (file `public/checkbox.js`, nạp bằng thẻ script thường). Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    onChange: fn(),
    children: "Ghi nhớ đăng nhập"
  },
} satisfies Meta<typeof SakugaCheckbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Checkbox: Story = {};

// Xem va sua HTML, CSS, bien mau ngay trong Storybook
export const Customize: Story = {
  name: 'Tùy chỉnh HTML/CSS',
  render: () => <SakugaPlayground tag="sakuga-checkbox" html={"<sakuga-checkbox>Ghi nhớ đăng nhập</sakuga-checkbox>"} />,
  parameters: { controls: { disable: true }, actions: { disable: true }, docs: { source: { code: "<sakuga-checkbox>Ghi nhớ đăng nhập</sakuga-checkbox>", language: 'html' } } },
};
