import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { SakugaComposer } from '../react';

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { SakugaComposer } from 'products/sakuga-vfx/src/react';\n\nexport function Example() {\n  return (\n    <SakugaComposer placeholder=\"Hỏi gì đó...\"\n      onSend={(e) => console.log(e.detail)}\n    />\n  );\n}";

const meta = {
  title: 'Sakuga VFX/Composer',
  component: SakugaComposer,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-composer>` (file `public/composer.js`, nạp bằng thẻ script thường). Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    placeholder: "Hỏi gì đó...",
    onSend: fn()
  },
} satisfies Meta<typeof SakugaComposer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Composer: Story = {};
