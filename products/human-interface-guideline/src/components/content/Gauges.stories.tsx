import type { Meta, StoryObj } from '@storybook/react-vite';
import { Gauge } from '../../hig/content';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Content/Gauges',
  component: Gauge,
  tags: ['autodocs'],
  args: { value: 72, label: 'Pin', unit: '%' },
  parameters: higDocs('Gauges', 'Thể hiện một giá trị trong một khoảng, dạng vòng cung hoặc thanh.'),
} satisfies Meta<typeof Gauge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Circular: Story = {};
export const Linear: Story = { args: { style: 'linear', value: 140, min: 0, max: 300, label: 'Chỉ số AQI', unit: '' } };
