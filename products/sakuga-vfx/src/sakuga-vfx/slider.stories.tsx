import type { Meta, StoryObj } from '@storybook/react-vite';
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
