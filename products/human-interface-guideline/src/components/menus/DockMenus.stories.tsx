import type { Meta, StoryObj } from '@storybook/react-vite';
import { DockMenu } from '../../hig/menus';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Menus/Dock Menus',
  component: DockMenu,
  tags: ['autodocs'],
  args: { items: [{ label: 'Cửa sổ mới' }, { label: 'Tin nhắn mới' }, { type: 'separator' }, { label: 'Mở khi đăng nhập', checked: true }, { label: 'Hiện trong Finder' }] },
  parameters: higDocs("Dock menus", "Menu khi nhấn chuột phải vào biểu tượng app trên Dock của Mac."),
} satisfies Meta<typeof DockMenu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
