import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { SakugaPullRefresh } from '../react';

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { SakugaPullRefresh } from 'products/sakuga-vfx/src/react';\n\nexport function Example() {\n  return (\n    <SakugaPullRefresh\n      onRefresh={(e) => console.log(e.detail)}\n    />\n  );\n}";

const meta = {
  title: 'Sakuga VFX/Pull to Refresh',
  component: SakugaPullRefresh,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-pull-refresh>` (file `public/pull-refresh.js`, nạp bằng thẻ script thường). Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    onRefresh: fn()
  },
} satisfies Meta<typeof SakugaPullRefresh>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PullRefresh: Story = {};
