import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { SakugaRadio } from '../react';

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { SakugaRadio } from 'products/sakuga-vfx/src/react';\n\nexport function Example() {\n  return (\n    <SakugaRadio label=\"Gói\"\n      onChange={(e) => console.log(e.detail)}\n    >\n      <option value=\"a\">Gói A</option>\n      <option value=\"b\">Gói B</option>\n    </SakugaRadio>\n  );\n}";

const meta = {
  title: 'Sakuga VFX/Radio',
  component: SakugaRadio,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-radio>` (file `public/radio.js`, nạp bằng thẻ script thường). Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    label: "Gói",
    onChange: fn()
  },
  render: (args) => <SakugaRadio {...args}><option value="a">Gói A</option><option value="b">Gói B</option></SakugaRadio>,
} satisfies Meta<typeof SakugaRadio>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Radio: Story = {};
