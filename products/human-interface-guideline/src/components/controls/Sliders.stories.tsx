import type { Meta, StoryObj } from '@storybook/react-vite';
import { Slider } from '../../hig/controls';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Controls/Sliders',
  component: Slider,
  tags: ['autodocs'],
  args: { value: 60 },
  parameters: higDocs('Sliders', 'Thanh trượt chọn giá trị trong một khoảng liên tục, có biểu tượng ở hai đầu để thể hiện giá trị nhỏ và lớn.'),
} satisfies Meta<typeof Slider>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Volume: Story = {};
export const Brightness: Story = { args: { minIcon: '🔅', maxIcon: '🔆', label: 'Độ sáng', value: 30 } };
export const Disabled: Story = { args: { disabled: true } };
