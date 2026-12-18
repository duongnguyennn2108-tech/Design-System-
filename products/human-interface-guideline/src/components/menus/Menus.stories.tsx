import type { Meta, StoryObj } from '@storybook/react-vite';
import { Menu } from '../../hig/menus';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Menus/Menus',
  component: Menu,
  tags: ['autodocs'],
  args: { title: 'Sắp xếp', items: [{ label: 'Tên', checked: true }, { label: 'Ngày sửa', checked: false }, { label: 'Kích thước', checked: false }, { type: 'separator' }, { label: 'Tăng dần', checked: true }, { label: 'Giảm dần', checked: false }] },
  parameters: higDocs("Menus", "Danh sách lệnh hoặc lựa chọn hiện tạm thời. Nhóm lệnh liên quan bằng dấu phân cách, dùng dấu ✓ cho lựa chọn đang bật."),
} satisfies Meta<typeof Menu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Glass: Story = { args: { glass: true } };
