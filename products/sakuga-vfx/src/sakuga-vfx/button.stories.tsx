import type { Meta, StoryObj } from '@storybook/react-vite';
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
