import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stepper } from '../../hig/controls';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Controls/Steppers',
  component: Stepper,
  tags: ['autodocs'],
  args: { value: 2, min: 1, max: 10 },
  parameters: higDocs('Steppers', 'Hai nút cộng/trừ để tăng giảm giá trị theo bước nhỏ. Luôn hiện giá trị hiện tại bên cạnh.'),
} satisfies Meta<typeof Stepper>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const AtMinimum: Story = { name: 'At Minimum', args: { value: 1 } };
