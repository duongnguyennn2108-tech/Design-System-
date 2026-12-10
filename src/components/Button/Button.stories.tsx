import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent } from 'storybook/test';
import { Icon } from '../../Icons/Icon';
import { Button } from './Button';

const meta = {
  title: 'Thành phần/Button',
  component: Button,
  tags: ['autodocs'],
  args: {
    children: 'Lưu',
    variant: 'primary',
    disabled: false,
    onClick: fn(),
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['primary', 'secondary'],
      description: 'Kiểu hiển thị của nút',
      table: { defaultValue: { summary: 'primary' } },
    },
    children: { control: 'text', description: 'Nội dung bên trong nút' },
    disabled: { control: 'boolean', description: 'Vô hiệu hoá nút' },
    onClick: { description: 'Gọi khi người dùng bấm nút' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Nút bấm cơ bản của design system. Nhận mọi thuộc tính của thẻ `<button>` và thêm prop `variant`.',
      },
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { variant: 'primary' },
  play: async ({ args, canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Lưu' }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

export const Secondary: Story = {
  args: { variant: 'secondary', children: 'Huỷ' },
};

export const Disabled: Story = {
  name: 'Vô hiệu',
  args: { disabled: true },
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole('button', { name: 'Lưu' });
    await expect(button).toBeDisabled();
    await userEvent.click(button, { pointerEventsCheck: 0 });
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const SecondaryDisabled: Story = {
  name: 'Secondary (vô hiệu)',
  args: { variant: 'secondary', disabled: true, children: 'Huỷ' },
};

export const WithIcon: Story = {
  name: 'Có icon',
  args: {
    children: (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
        <Icon name="plus" size={16} />
        Thêm mới
      </span>
    ),
  },
  argTypes: { children: { control: false } },
};

export const LongLabel: Story = {
  name: 'Nhãn dài',
  args: { children: 'Lưu thay đổi và tiếp tục sang bước tiếp theo' },
};

export const AllVariants: Story = {
  name: 'Tất cả biến thể',
  render: (args) => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <Button {...args} variant="primary">Primary</Button>
      <Button {...args} variant="secondary">Secondary</Button>
      <Button {...args} variant="primary" disabled>Primary vô hiệu</Button>
      <Button {...args} variant="secondary" disabled>Secondary vô hiệu</Button>
    </div>
  ),
  parameters: { controls: { disable: true } },
};
