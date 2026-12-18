import type { Meta, StoryObj } from '@storybook/react-vite';
import { OutlineView } from '../../hig/navigation';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Navigation/Outline Views',
  component: OutlineView,
  tags: ['autodocs'],
  args: { tree: { 'Dự án': { 'Design System': { 'Foundations': null, 'Components': null }, 'Website': null }, 'Ảnh': { 'Sự kiện': null }, 'Ghi chú.txt': null }, defaultExpanded: ['Dự án'] },
  parameters: higDocs("Outline views", "Danh sách dạng cây có tam giác mở/đóng từng cấp."),
} satisfies Meta<typeof OutlineView>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
