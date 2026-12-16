import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { SakugaOtp } from '../react';

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { SakugaOtp } from 'products/sakuga-vfx/src/react';\n\nexport function Example() {\n  return (\n    <SakugaOtp\n      onComplete={(e) => console.log(e.detail)}\n    />\n  );\n}";

const meta = {
  title: 'Sakuga VFX/OTP',
  component: SakugaOtp,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-otp>` (file `public/otp.js`, nạp bằng thẻ script thường). Method qua ref: `clearAll()`. Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    onComplete: fn()
  },
} satisfies Meta<typeof SakugaOtp>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Otp: Story = {};
