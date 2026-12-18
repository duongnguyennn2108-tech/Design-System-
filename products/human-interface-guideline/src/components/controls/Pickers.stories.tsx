import type { Meta, StoryObj } from '@storybook/react-vite';
import { Picker } from '../../hig/controls';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Controls/Pickers',
  component: Picker,
  tags: ['autodocs'],
  args: { options: ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6', 'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'], value: 'Tháng 6', label: 'Tháng' },
  parameters: higDocs('Pickers', 'Bánh xe cuộn để chọn một giá trị trong danh sách có thứ tự, tránh lỗi khi gõ tay.'),
} satisfies Meta<typeof Picker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Months: Story = {};
export const Minutes: Story = { args: { options: ['00', '15', '30', '45'], value: '30', label: 'Phút' } };
