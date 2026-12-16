import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { SakugaDialog } from '../react';

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { SakugaDialog } from 'products/sakuga-vfx/src/react';\n\nexport function Example() {\n  return (\n    <SakugaDialog heading=\"Triển khai bản phát hành?\"\n      onOpen={(e) => console.log(e.detail)}\n    />\n  );\n}";

const meta = {
  title: 'Sakuga VFX/Dialog',
  component: SakugaDialog,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-dialog>` (file `public/dialog.js`, nạp bằng thẻ script thường). Method qua ref: `open(), close()`. Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    heading: "Triển khai bản phát hành?",
    onOpen: fn(),
    onClose: fn()
  },
} satisfies Meta<typeof SakugaDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Dialog: Story = {};
