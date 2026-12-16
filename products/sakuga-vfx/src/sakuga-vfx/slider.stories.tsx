import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaPlayground } from './SakugaPlayground';
import { fn } from 'storybook/test';
import { SakugaSlider } from '../react';

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { SakugaSlider } from 'products/sakuga-vfx/src/react';\n\nexport function Example() {\n  return (\n    <SakugaSlider label=\"Âm lượng\" value={30}\n      onChange={(e) => console.log(e.detail)}\n    />\n  );\n}";

const meta = {
  title: 'Sakuga VFX/Slider',
  component: SakugaSlider,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-slider>` (file `public/slider.js`, nạp bằng thẻ script thường). Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    label: "Âm lượng",
    value: 30,
    onChange: fn(),
    onInput: fn()
  },
} satisfies Meta<typeof SakugaSlider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Slider: Story = {};

// Xem va sua HTML, CSS, bien mau ngay trong Storybook
export const Customize: Story = {
  name: 'Tùy chỉnh HTML/CSS',
  render: () => <SakugaPlayground tag="sakuga-slider" html={"<sakuga-slider value=\"30\" label=\"Âm lượng\"></sakuga-slider>"} />,
  parameters: { controls: { disable: true }, actions: { disable: true }, docs: { source: { code: "<sakuga-slider value=\"30\" label=\"Âm lượng\"></sakuga-slider>", language: 'html' } } },
};
