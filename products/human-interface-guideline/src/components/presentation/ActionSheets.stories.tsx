import type { Meta, StoryObj } from '@storybook/react-vite';
import { ActionSheet } from '../../hig/presentation';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Presentation/Action Sheets',
  component: ActionSheet,
  tags: ['autodocs'],
  args: { title: 'Ghi chú này sẽ bị xoá khỏi mọi thiết bị.', actions: [{ label: 'Xoá ghi chú', style: 'destructive' }, { label: 'Huỷ', style: 'cancel' }] },
  parameters: higDocs("Action sheets", "Danh sách lựa chọn trượt từ dưới lên, liên quan tới hành động người dùng vừa làm. Luôn có nút Huỷ."),
} satisfies Meta<typeof ActionSheet>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const ManyActions: Story = { name: "Many Actions", args: { title: undefined, actions: [{ label: 'Chụp ảnh' }, { label: 'Chọn từ thư viện' }, { label: 'Duyệt tệp' }, { label: 'Huỷ', style: 'cancel' }] } };
