import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Icon, icons } from './Icon';

const iconNames = Object.keys(icons);

const meta = {
  title: 'Thành phần/Icon',
  component: Icon,
  tags: ['autodocs'],
  args: { name: iconNames[0] ?? 'check', size: 24 },
  argTypes: {
    name: {
      control: 'select',
      options: iconNames,
      description: 'Tên file SVG trong `src/Icons/svg` (không có đuôi .svg)',
    },
    size: {
      control: { type: 'range', min: 12, max: 96, step: 4 },
      description: 'Kích thước icon (px)',
      table: { defaultValue: { summary: '24' } },
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Hiển thị icon SVG theo tên. Thêm icon mới bằng cách bỏ file `.svg` vào `src/Icons/svg`, icon sẽ tự xuất hiện ở đây.',
      },
    },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'Mặc định',
  play: async ({ canvasElement }) => {
    const svg = canvasElement.querySelector('svg');
    await expect(svg).not.toBeNull();
    await expect(svg).toHaveAttribute('width', '24');
  },
};

export const Small: Story = { name: 'Nhỏ', args: { size: 16 } };

export const Large: Story = { name: 'Lớn', args: { size: 48 } };

export const Sizes: Story = {
  name: 'Các kích thước',
  render: ({ name }) => (
    <div style={{ display: 'flex', alignItems: 'end', gap: 16 }}>
      {[16, 20, 24, 32, 48].map((s) => (
        <div key={s} style={{ display: 'grid', justifyItems: 'center', gap: 4 }}>
          <Icon name={name} size={s} />
          <span style={{ fontSize: 12 }}>{s}px</span>
        </div>
      ))}
    </div>
  ),
  argTypes: { size: { control: false } },
};

export const AllIcons: Story = {
  name: 'Tất cả icon',
  render: ({ size }) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(96px, 1fr))', gap: 12 }}>
      {iconNames.map((n) => (
        <div key={n} style={{ display: 'grid', justifyItems: 'center', gap: 6, padding: 12, border: '1px solid #e5e7eb', borderRadius: 8 }}>
          <Icon name={n} size={size} />
          <span style={{ fontSize: 12 }}>{n}</span>
        </div>
      ))}
    </div>
  ),
  argTypes: { name: { control: false } },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('svg').length).toBe(iconNames.length);
  },
};

export const UnknownName: Story = {
  name: 'Tên không tồn tại',
  args: { name: 'khong-co-icon-nay' },
  argTypes: { name: { control: 'text' } },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('svg')).toBeNull();
  },
};
