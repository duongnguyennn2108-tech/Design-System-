import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { SakugaCopy } from '../react';

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { SakugaCopy } from 'products/sakuga-vfx/src/react';\n\nexport function Example() {\n  return (\n    <SakugaCopy value=\"npm i sakuga-vfx\"\n      onCopy={(e) => console.log(e.detail)}\n    />\n  );\n}";

const meta = {
  title: 'Sakuga VFX/Copy',
  component: SakugaCopy,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-copy>` (file `public/copy.js`, nạp bằng thẻ script thường). Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    value: "npm i sakuga-vfx",
    onCopy: fn()
  },
} satisfies Meta<typeof SakugaCopy>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Copy: Story = {};
