import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaPlayground } from './SakugaPlayground';
import { fn } from 'storybook/test';
import { SakugaButton } from '../react';

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { SakugaButton } from 'products/sakuga-vfx/src/react';\n\nexport function Example() {\n  return (\n    <SakugaButton\n      onClick={(e) => console.log(e.detail)}\n    >\n      Xác nhận\n    </SakugaButton>\n  );\n}";

const meta = {
  title: 'Sakuga VFX/Button',
  component: SakugaButton,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-button>` (file `public/button.js`, nạp bằng thẻ script thường). Method qua ref: `done()`. Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    onClick: fn(),
    children: "Xác nhận"
  },
} satisfies Meta<typeof SakugaButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Button: Story = {};

// Xem va sua HTML, CSS, bien mau ngay trong Storybook
export const Customize: Story = {
  name: 'Tùy chỉnh HTML/CSS',
  render: () => <SakugaPlayground tag="sakuga-button" html={"<sakuga-button data-demo=\"primary\">Xác nhận</sakuga-button> <sakuga-button variant=\"secondary\">Huỷ</sakuga-button>"} />,
  parameters: { controls: { disable: true }, actions: { disable: true }, docs: { source: { code: "<sakuga-button data-demo=\"primary\">Xác nhận</sakuga-button> <sakuga-button variant=\"secondary\">Huỷ</sakuga-button>", language: 'html' } } },
};
