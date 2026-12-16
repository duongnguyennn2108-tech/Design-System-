import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { SakugaSelect } from '../react';

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { SakugaSelect } from 'products/sakuga-vfx/src/react';\n\nexport function Example() {\n  return (\n    <SakugaSelect placeholder=\"Chọn model\"\n      onChange={(e) => console.log(e.detail)}\n    >\n      <option value=\"flash\">Flash</option>\n      <option value=\"pro\">Pro</option>\n    </SakugaSelect>\n  );\n}";

const meta = {
  title: 'Sakuga VFX/Select',
  component: SakugaSelect,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-select>` (file `public/select.js`, nạp bằng thẻ script thường). Method qua ref: `close()`. Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    placeholder: "Chọn model",
    onChange: fn()
  },
  render: (args) => <SakugaSelect {...args}><option value="flash">Flash</option><option value="pro">Pro</option></SakugaSelect>,
} satisfies Meta<typeof SakugaSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Select: Story = {};
