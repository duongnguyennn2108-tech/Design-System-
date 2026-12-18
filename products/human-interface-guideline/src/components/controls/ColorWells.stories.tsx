import type { Meta, StoryObj } from '@storybook/react-vite';
import { ColorWell } from '../../hig/controls';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Controls/Color Wells',
  component: ColorWell,
  tags: ['autodocs'],
  args: { label: 'Màu chữ', value: '#007aff' },
  parameters: higDocs('Color wells', 'Ô màu hiện màu đang dùng; bấm để mở bảng chọn màu của hệ thống.'),
} satisfies Meta<typeof ColorWell>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Highlight: Story = { args: { label: 'Màu tô sáng', value: '#ffcc00' } };
