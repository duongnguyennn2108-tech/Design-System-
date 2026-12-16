import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaPlayground } from './SakugaPlayground';
import { fn } from 'storybook/test';
import { SakugaDropzone } from '../react';

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { SakugaDropzone } from 'products/sakuga-vfx/src/react';\n\nexport function Example() {\n  return (\n    <SakugaDropzone\n      onChange={(e) => console.log(e.detail)}\n    />\n  );\n}";

const meta = {
  title: 'Sakuga VFX/Crater Dropzone',
  component: SakugaDropzone,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-dropzone>` (file `public/dropzone.js`, nạp bằng thẻ script thường). Method qua ref: `reset()`. Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    onChange: fn()
  },
} satisfies Meta<typeof SakugaDropzone>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Dropzone: Story = {};

// Xem va sua HTML, CSS, bien mau ngay trong Storybook
export const Customize: Story = {
  name: 'Tùy chỉnh HTML/CSS',
  render: () => <SakugaPlayground tag="sakuga-dropzone" html={"<sakuga-dropzone></sakuga-dropzone>"} />,
  parameters: { controls: { disable: true }, actions: { disable: true }, docs: { source: { code: "<sakuga-dropzone></sakuga-dropzone>", language: 'html' } } },
};
