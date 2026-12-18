import type { Meta, StoryObj } from '@storybook/react-vite';
import { HomeScreenQuickActions } from '../../hig/menus';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Menus/Home Screen Quick Actions',
  component: HomeScreenQuickActions,
  tags: ['autodocs'],
  args: { actions: [{ label: 'Ghi chú mới', icon: '✎' }, { label: 'Danh sách mới', icon: '☑︎' }, { label: 'Quét tài liệu', icon: '⎙' }, { label: 'Ghi chú gần đây', icon: '🕘', subtitle: 'Họp nhóm thiết kế' }] },
  parameters: higDocs("Home Screen quick actions", "Tác vụ nhanh khi giữ lâu biểu tượng app trên Màn hình chính. Tối đa vài lệnh hay dùng nhất."),
} satisfies Meta<typeof HomeScreenQuickActions>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
