import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaPlayground } from './SakugaPlayground';
import { useRef, type ComponentProps } from 'react';
import { SakugaButton, type SakugaElement } from '../react';
import { SakugaToast } from '../react';

function ToastDemo(args: ComponentProps<typeof SakugaToast>) {
  const toast = useRef<SakugaElement>(null);
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <SakugaButton variant="secondary" onClick={() => (toast.current as unknown as { show: (t: string) => void }).show('Đã lưu thành công!')}>Lưu</SakugaButton>
      <SakugaToast ref={toast} {...args} />
    </div>
  );
}

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { useRef, type ComponentProps } from 'react';\nimport { SakugaButton, SakugaToast, type SakugaElement } from 'products/sakuga-vfx/src/react';\n\nexport function SaveBar() {\n  const toast = useRef<SakugaElement>(null);\n  return (\n    <>\n      <SakugaButton variant=\"secondary\" onClick={() => (toast.current as any).show('Đã lưu!')}>Lưu</SakugaButton>\n      <SakugaToast ref={toast} />\n    </>\n  );\n}";

const meta = {
  title: 'Sakuga VFX/Toast',
  component: SakugaToast,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-toast>` (file `public/toast.js`, nạp bằng thẻ script thường). Method qua ref: `show(text), hide()`. Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    
  },
  render: (args) => <ToastDemo {...args} />,
} satisfies Meta<typeof SakugaToast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Toast: Story = {};

// Xem va sua HTML, CSS, bien mau ngay trong Storybook
export const Customize: Story = {
  name: 'Tùy chỉnh HTML/CSS',
  render: () => <SakugaPlayground tag="sakuga-toast" html={"<sakuga-button variant=\"secondary\" data-demo=\"save\">Lưu</sakuga-button> <sakuga-toast></sakuga-toast>"} />,
  parameters: { controls: { disable: true }, actions: { disable: true }, docs: { source: { code: "<sakuga-button variant=\"secondary\" data-demo=\"save\">Lưu</sakuga-button> <sakuga-toast></sakuga-toast>", language: 'html' } } },
};
