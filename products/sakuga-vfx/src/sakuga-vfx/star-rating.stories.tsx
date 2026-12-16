import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaPlayground } from './SakugaPlayground';
import { fn } from 'storybook/test';
import { SakugaStarRating } from '../react';

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { SakugaStarRating } from 'products/sakuga-vfx/src/react';\n\nexport function Example() {\n  return (\n    <SakugaStarRating\n      onChange={(e) => console.log(e.detail)}\n    />\n  );\n}";

const meta = {
  title: 'Sakuga VFX/Star Rating',
  component: SakugaStarRating,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-star-rating>` (file `public/star-rating.js`, nạp bằng thẻ script thường). Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    onChange: fn()
  },
} satisfies Meta<typeof SakugaStarRating>;

export default meta;
type Story = StoryObj<typeof meta>;

export const StarRating: Story = {};

// Xem va sua HTML, CSS, bien mau ngay trong Storybook
export const Customize: Story = {
  name: 'Tùy chỉnh HTML/CSS',
  render: () => <SakugaPlayground tag="sakuga-star-rating" html={"<sakuga-star-rating></sakuga-star-rating>"} />,
  parameters: { controls: { disable: true }, actions: { disable: true }, docs: { source: { code: "<sakuga-star-rating></sakuga-star-rating>", language: 'html' } } },
};
