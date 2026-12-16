import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaPlayground } from './SakugaPlayground';
import { fn } from 'storybook/test';
import { SakugaAccordion } from '../react';

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { SakugaAccordion } from 'products/sakuga-vfx/src/react';\n\nexport function Example() {\n  return (\n    <SakugaAccordion heading=\"Tool trace · 3 bước\"\n      onToggle={(e) => console.log(e.detail)}\n    />\n  );\n}";

const meta = {
  title: 'Sakuga VFX/Accordion',
  component: SakugaAccordion,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-accordion>` (file `public/accordion.js`, nạp bằng thẻ script thường). Method qua ref: `open(), close()`. Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    heading: "Tool trace · 3 bước",
    onToggle: fn()
  },
} satisfies Meta<typeof SakugaAccordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Accordion: Story = {};

// Xem va sua HTML, CSS, bien mau ngay trong Storybook
export const Customize: Story = {
  name: 'Tùy chỉnh HTML/CSS',
  render: () => <SakugaPlayground tag="sakuga-accordion" html={"<sakuga-accordion heading=\"Tool trace · 3 bước\"></sakuga-accordion>"} />,
  parameters: { controls: { disable: true }, actions: { disable: true }, docs: { source: { code: "<sakuga-accordion heading=\"Tool trace · 3 bước\"></sakuga-accordion>", language: 'html' } } },
};
