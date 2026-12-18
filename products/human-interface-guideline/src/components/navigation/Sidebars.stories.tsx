import type { Meta, StoryObj } from '@storybook/react-vite';
import { Sidebar } from '../../hig/navigation';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Navigation/Sidebars',
  component: Sidebar,
  tags: ['autodocs'],
  args: { sections: [{ items: [{ label: 'Gần đây', icon: '🕘' }, { label: 'Ứng dụng', icon: '◫' }, { label: 'Tài liệu', icon: '📄', count: 12 }] }, { title: 'Vị trí', items: [{ label: 'iCloud Drive', icon: '☁︎' }, { label: 'Màn hình', icon: '▭' }, { label: 'Tải về', icon: '↓', count: 4 }] }, { title: 'Thẻ', items: [{ label: 'Quan trọng', icon: '●' }, { label: 'Công việc', icon: '●' }] }] },
  parameters: higDocs("Sidebars", "Thanh bên cho phép đi nhanh tới các khu vực ngang hàng trong app."),
} satisfies Meta<typeof Sidebar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
