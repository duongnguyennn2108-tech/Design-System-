import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { SakugaCommand } from '../react';

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { SakugaCommand } from 'products/sakuga-vfx/src/react';\n\nexport function Example() {\n  return (\n    <SakugaCommand\n      onExecute={(e) => console.log(e.detail)}\n    />\n  );\n}";

const meta = {
  title: 'Sakuga VFX/Command Palette',
  component: SakugaCommand,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-command>` (file `public/command.js`, nạp bằng thẻ script thường). Method qua ref: `close()`. Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    onExecute: fn()
  },
} satisfies Meta<typeof SakugaCommand>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Command: Story = {};
