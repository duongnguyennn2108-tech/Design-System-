import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaPlayground } from './SakugaPlayground';
import { fn } from 'storybook/test';
import { SakugaSwipeDeck } from '../react';

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { SakugaSwipeDeck } from 'products/sakuga-vfx/src/react';\n\nexport function Example() {\n  return (\n    <SakugaSwipeDeck\n      onSwipe={(e) => console.log(e.detail)}\n    />\n  );\n}";

const meta = {
  title: 'Sakuga VFX/Swipe Deck',
  component: SakugaSwipeDeck,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-swipe-deck>` (file `public/swipe-deck.js`, nạp bằng thẻ script thường). Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    onSwipe: fn()
  },
} satisfies Meta<typeof SakugaSwipeDeck>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SwipeDeck: Story = {};

// Xem va sua HTML, CSS, bien mau ngay trong Storybook
export const Customize: Story = {
  name: 'Tùy chỉnh HTML/CSS',
  render: () => <SakugaPlayground tag="sakuga-swipe-deck" html={"<sakuga-swipe-deck></sakuga-swipe-deck>"} />,
  parameters: { controls: { disable: true }, actions: { disable: true }, docs: { source: { code: "<sakuga-swipe-deck></sakuga-swipe-deck>", language: 'html' } } },
};
