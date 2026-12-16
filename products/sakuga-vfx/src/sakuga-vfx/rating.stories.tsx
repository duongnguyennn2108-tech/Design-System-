import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { SakugaRating } from '../react';

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { SakugaRating } from 'products/sakuga-vfx/src/react';\n\nexport function Example() {\n  return (\n    <SakugaRating label=\"Đánh giá\"\n      onChange={(e) => console.log(e.detail)}\n    />\n  );\n}";

const meta = {
  title: 'Sakuga VFX/Rating',
  component: SakugaRating,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-rating>` (file `public/rating.js`, nạp bằng thẻ script thường). Method qua ref: `set(n)`. Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    label: "Đánh giá",
    onChange: fn()
  },
} satisfies Meta<typeof SakugaRating>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Rating: Story = {};
