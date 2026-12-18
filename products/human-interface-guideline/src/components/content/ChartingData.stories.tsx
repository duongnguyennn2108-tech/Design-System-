import type { Meta, StoryObj } from '@storybook/react-vite';
import { Chart } from '../../hig/content';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Content/Charting Data',
  component: Chart,
  tags: ['autodocs'],
  args: { type: 'line', title: 'Doanh thu theo tháng', unit: 'triệu', data: [{ label: 'T1', value: 120 }, { label: 'T2', value: 135 }, { label: 'T3', value: 128 }, { label: 'T4', value: 160 }, { label: 'T5', value: 172 }, { label: 'T6', value: 190 }] },
  parameters: higDocs('Charting data', 'Nguyên tắc trình bày dữ liệu: chọn loại biểu đồ theo câu hỏi người dùng cần trả lời, tóm tắt ý chính bằng chữ.'),
} satisfies Meta<typeof Chart>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Trend: Story = {};
export const Comparison: Story = { args: { type: 'bar', title: 'So sánh theo khu vực', data: [{ label: 'Bắc', value: 340 }, { label: 'Trung', value: 210 }, { label: 'Nam', value: 420 }] } };
