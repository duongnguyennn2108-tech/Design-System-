import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaPlayground } from './SakugaPlayground';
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

// Xem va sua HTML, CSS, bien mau ngay trong Storybook
export const Customize: Story = {
  name: 'Tùy chỉnh HTML/CSS',
  render: () => <SakugaPlayground tag="sakuga-otp" html={"<sakuga-otp></sakuga-otp>"} />,
  parameters: { controls: { disable: true }, actions: { disable: true }, docs: { source: { code: "<sakuga-otp></sakuga-otp>", language: 'html' } } },
};
