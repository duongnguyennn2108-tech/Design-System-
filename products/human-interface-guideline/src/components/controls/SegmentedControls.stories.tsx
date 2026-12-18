import type { Meta, StoryObj } from '@storybook/react-vite';
import { SegmentedControl } from '../../hig/controls';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Controls/Segmented Controls',
  component: SegmentedControl,
  tags: ['autodocs'],
  args: { options: ['Ngày', 'Tuần', 'Tháng', 'Năm'], value: 'Tuần' },
  parameters: higDocs('Segmented controls', 'Nhóm các phân đoạn loại trừ nhau, dùng để chuyển chế độ xem hoặc chọn một trong vài lựa chọn ngắn.'),
} satisfies Meta<typeof SegmentedControl>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const TwoSegments: Story = { name: 'Two Segments', args: { options: ['Danh sách', 'Lưới'], value: 'Danh sách' } };
export const Disabled: Story = { args: { disabled: true } };
