import type { Meta, StoryObj } from '@storybook/react-vite';
import { ContextMenu } from '../../hig/menus';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Menus/Context Menus',
  component: ContextMenu,
  tags: ['autodocs'],
  args: { items: [{ label: 'Chia sẻ', icon: '⇪' }, { label: 'Yêu thích', icon: '♡' }, { label: 'Sao chép', icon: '⧉' }, { type: 'separator' }, { label: 'Xoá', icon: '🗑', destructive: true }] },
  parameters: higDocs("Context menus", "Menu theo ngữ cảnh khi nhấn chuột phải hoặc giữ lâu. Chỉ chứa lệnh liên quan tới đối tượng đang chọn."),
} satisfies Meta<typeof ContextMenu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
