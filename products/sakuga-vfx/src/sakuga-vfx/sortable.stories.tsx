import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaPlayground } from './SakugaPlayground';
import { fn } from 'storybook/test';
import { SakugaSortable } from '../react';

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { SakugaSortable } from 'products/sakuga-vfx/src/react';\n\nexport function Example() {\n  return (\n    <SakugaSortable\n      onReorder={(e) => console.log(e.detail)}\n    />\n  );\n}";

const meta = {
  title: 'Sakuga VFX/Sortable',
  component: SakugaSortable,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-sortable>` (file `public/sortable.js`, nạp bằng thẻ script thường). Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    onReorder: fn()
  },
} satisfies Meta<typeof SakugaSortable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sortable: Story = {};

// Xem va sua HTML, CSS, bien mau ngay trong Storybook
export const Customize: Story = {
  name: 'Tùy chỉnh HTML/CSS',
  render: () => <SakugaPlayground tag="sakuga-sortable" html={"<sakuga-sortable></sakuga-sortable>"} />,
  parameters: { controls: { disable: true }, actions: { disable: true }, docs: { source: { code: "<sakuga-sortable></sakuga-sortable>", language: 'html' } } },
};
