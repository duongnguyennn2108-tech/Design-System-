import type { Meta, StoryObj } from '@storybook/react-vite';
import { MenuBar } from '../../hig/menus';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Menus/The Menu Bar',
  component: MenuBar,
  tags: ['autodocs'],
  args: { app: 'Storybook', menus: [{ title: 'Tệp', items: [{ label: 'Mới', shortcut: '⌘N' }, { label: 'Mở…', shortcut: '⌘O' }, { type: 'separator' }, { label: 'Lưu', shortcut: '⌘S' }] }, { title: 'Sửa', items: [{ label: 'Hoàn tác', shortcut: '⌘Z' }, { label: 'Làm lại', shortcut: '⇧⌘Z', disabled: true }, { type: 'separator' }, { label: 'Cắt', shortcut: '⌘X' }, { label: 'Sao chép', shortcut: '⌘C' }, { label: 'Dán', shortcut: '⌘V' }] }, { title: 'Xem', items: [{ label: 'Hiện thanh bên', shortcut: '⌃⌘S' }] }, { title: 'Cửa sổ', items: [{ label: 'Thu nhỏ', shortcut: '⌘M' }] }, { title: 'Trợ giúp', items: [{ label: 'Trợ giúp Storybook' }] }] },
  parameters: higDocs("The menu bar", "Thanh menu ở đỉnh màn hình Mac, sắp xếp theo thứ tự chuẩn: tên app, Tệp, Sửa, Xem, Cửa sổ, Trợ giúp. Bấm vào một menu để mở."),
} satisfies Meta<typeof MenuBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
