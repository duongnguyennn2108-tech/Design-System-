import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../../../src/components/Button/Button';

// Button dung chung, hien thi voi token cua Human Interface Guideline
const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Lưu' },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = { args: { variant: 'primary' } };
export const Secondary: Story = { args: { variant: 'secondary' } };
export const Disabled: Story = { args: { disabled: true } };
