import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaPlayground } from './SakugaPlayground';
import { fn } from 'storybook/test';
import { SakugaNotifyStack } from '../react';

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { SakugaNotifyStack } from 'products/sakuga-vfx/src/react';\n\nexport function Example() {\n  return (\n    <SakugaNotifyStack\n      onClear={(e) => console.log(e.detail)}\n    />\n  );\n}";

const meta = {
  title: 'Sakuga VFX/Notify Stack',
  component: SakugaNotifyStack,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-notify-stack>` (file `public/notify-stack.js`, nạp bằng thẻ script thường). Method qua ref: `incoming(text), clearAll()`. Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    onClear: fn()
  },
} satisfies Meta<typeof SakugaNotifyStack>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NotifyStack: Story = {};

// Xem va sua HTML, CSS, bien mau ngay trong Storybook
export const Customize: Story = {
  name: 'Tùy chỉnh HTML/CSS',
  render: () => <SakugaPlayground tag="sakuga-notify-stack" html={"<sakuga-notify-stack></sakuga-notify-stack>"} />,
  parameters: { controls: { disable: true }, actions: { disable: true }, docs: { source: { code: "<sakuga-notify-stack></sakuga-notify-stack>", language: 'html' } } },
};
