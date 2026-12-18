import type { Meta, StoryObj } from '@storybook/react-vite';
import { Alert } from '../../hig/presentation';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Presentation/Alerts',
  component: Alert,
  tags: ['autodocs'],
  args: { title: 'Xoá ghi chú này?', message: 'Ghi chú sẽ bị xoá khỏi mọi thiết bị dùng iCloud.', actions: [{ label: 'Huỷ', style: 'cancel' }, { label: 'Xoá', style: 'destructive' }] },
  parameters: higDocs("Alerts", "Cảnh báo chặn màn hình cho thông tin quan trọng cần phản hồi ngay. Dùng ít, tiêu đề ngắn, nút nói rõ kết quả."),
} satisfies Meta<typeof Alert>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Destructive: Story = {};
export const SingleAction: Story = { name: "Single Action", args: { title: 'Không có kết nối', message: 'Kiểm tra Wi‑Fi rồi thử lại.', actions: [{ label: 'OK', preferred: true }] } };
export const ThreeActions: Story = { name: "Three Actions", args: { title: 'Lưu thay đổi?', actions: [{ label: 'Lưu', preferred: true }, { label: 'Không lưu', style: 'destructive' }, { label: 'Huỷ', style: 'cancel' }] } };
