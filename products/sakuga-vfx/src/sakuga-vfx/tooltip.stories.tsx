import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaTooltip } from '../react';

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { SakugaTooltip } from 'products/sakuga-vfx/src/react';\n\nexport function Example() {\n  return (\n    <SakugaTooltip text=\"Gợi ý hữu ích!\" label=\"Trợ giúp\"\n    />\n  );\n}";

const meta = {
  title: 'Sakuga VFX/Tooltip',
  component: SakugaTooltip,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-tooltip>` (file `public/tooltip.js`, nạp bằng thẻ script thường). Method qua ref: `show(), hide()`. Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    text: "Gợi ý hữu ích!",
    label: "Trợ giúp"
  },
} satisfies Meta<typeof SakugaTooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Tooltip: Story = {};
