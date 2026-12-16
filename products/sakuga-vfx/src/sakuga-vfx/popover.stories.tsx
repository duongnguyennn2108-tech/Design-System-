import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { SakugaPopover } from '../react';

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { SakugaPopover } from 'products/sakuga-vfx/src/react';\n\nexport function Example() {\n  return (\n    <SakugaPopover label=\"Thao tác\"\n      onAction={(e) => console.log(e.detail)}\n    />\n  );\n}";

const meta = {
  title: 'Sakuga VFX/Popover',
  component: SakugaPopover,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-popover>` (file `public/popover.js`, nạp bằng thẻ script thường). Method qua ref: `open(), close()`. Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    label: "Thao tác",
    onAction: fn(),
    onToggle: fn()
  },
} satisfies Meta<typeof SakugaPopover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Popover: Story = {};
