import type { Meta, StoryObj } from '@storybook/react-vite';
import { TabBar } from '../../hig/navigation';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Navigation/Tab Bars',
  component: TabBar,
  tags: ['autodocs'],
  args: { tabs: [{ label: 'Nghe ngay', icon: '▶︎' }, { label: 'Duyệt', icon: '◫' }, { label: 'Radio', icon: '◉' }, { label: 'Thư viện', icon: '♫', badge: 3 }, { label: 'Tìm kiếm', icon: '⌕' }] },
  parameters: higDocs("Tab bars", "Thanh thẻ ở đáy màn hình iOS để chuyển giữa các phần chính của app."),
} satisfies Meta<typeof TabBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const ThreeTabs: Story = { name: "Three Tabs", args: { tabs: [{ label: 'Trang chủ', icon: '⌂' }, { label: 'Lịch', icon: '▦' }, { label: 'Cá nhân', icon: '◯' }] } };
