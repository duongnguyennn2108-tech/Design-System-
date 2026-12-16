import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { SakugaStepper } from '../react';

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { SakugaStepper } from 'products/sakuga-vfx/src/react';\n\nexport function Example() {\n  return (\n    <SakugaStepper value={4} min={0} max={99}\n      onChange={(e) => console.log(e.detail)}\n    />\n  );\n}";

const meta = {
  title: 'Sakuga VFX/Stepper',
  component: SakugaStepper,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-stepper>` (file `public/stepper.js`, nạp bằng thẻ script thường). Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    value: 4,
    min: 0,
    max: 99,
    onChange: fn()
  },
} satisfies Meta<typeof SakugaStepper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Stepper: Story = {};
