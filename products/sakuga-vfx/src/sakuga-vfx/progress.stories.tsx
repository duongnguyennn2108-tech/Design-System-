import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { SakugaProgress } from '../react';

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { SakugaProgress } from 'products/sakuga-vfx/src/react';\n\nexport function Example() {\n  return (\n    <SakugaProgress label=\"Đang tải\" demo\n      onDone={(e) => console.log(e.detail)}\n    />\n  );\n}";

const meta = {
  title: 'Sakuga VFX/Progress',
  component: SakugaProgress,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-progress>` (file `public/progress.js`, nạp bằng thẻ script thường). Method qua ref: `set(n), reset()`. Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    label: "Đang tải",
    demo: true,
    onDone: fn()
  },
} satisfies Meta<typeof SakugaProgress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Progress: Story = {};
