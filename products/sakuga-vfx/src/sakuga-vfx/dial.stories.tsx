import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaPlayground } from './SakugaPlayground';
import { fn } from 'storybook/test';
import { SakugaDial } from '../react';

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { SakugaDial } from 'products/sakuga-vfx/src/react';\n\nexport function Example() {\n  return (\n    <SakugaDial value={0.4}\n      onChange={(e) => console.log(e.detail)}\n    />\n  );\n}";

const meta = {
  title: 'Sakuga VFX/Dial',
  component: SakugaDial,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-dial>` (file `public/dial.js`, nạp bằng thẻ script thường). Method qua ref: `simulateOverdrive()`. Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    value: 0.4,
    onChange: fn()
  },
} satisfies Meta<typeof SakugaDial>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Dial: Story = {};

// Xem va sua HTML, CSS, bien mau ngay trong Storybook
export const Customize: Story = {
  name: 'Tùy chỉnh HTML/CSS',
  render: () => <SakugaPlayground tag="sakuga-dial" html={"<sakuga-dial value=\"0.4\"></sakuga-dial>"} />,
  parameters: { controls: { disable: true }, actions: { disable: true }, docs: { source: { code: "<sakuga-dial value=\"0.4\"></sakuga-dial>", language: 'html' } } },
};
