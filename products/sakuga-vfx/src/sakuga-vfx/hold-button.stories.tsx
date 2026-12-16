import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaPlayground } from './SakugaPlayground';
import { fn } from 'storybook/test';
import { SakugaHoldButton } from '../react';

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { SakugaHoldButton } from 'products/sakuga-vfx/src/react';\n\nexport function Example() {\n  return (\n    <SakugaHoldButton label=\"Giữ để triển khai\" doneLabel=\"Đã triển khai\"\n      onConfirm={(e) => console.log(e.detail)}\n    />\n  );\n}";

const meta = {
  title: 'Sakuga VFX/Hold Button',
  component: SakugaHoldButton,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-hold-button>` (file `public/hold-button.js`, nạp bằng thẻ script thường). Method qua ref: `reset()`. Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    label: "Giữ để triển khai",
    doneLabel: "Đã triển khai",
    onConfirm: fn()
  },
} satisfies Meta<typeof SakugaHoldButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const HoldButton: Story = {};

// Xem va sua HTML, CSS, bien mau ngay trong Storybook
export const Customize: Story = {
  name: 'Tùy chỉnh HTML/CSS',
  render: () => <SakugaPlayground tag="sakuga-hold-button" html={"<sakuga-hold-button label=\"Giữ để triển khai\" done-label=\"Đã triển khai\"></sakuga-hold-button>"} />,
  parameters: { controls: { disable: true }, actions: { disable: true }, docs: { source: { code: "<sakuga-hold-button label=\"Giữ để triển khai\" done-label=\"Đã triển khai\"></sakuga-hold-button>", language: 'html' } } },
};
