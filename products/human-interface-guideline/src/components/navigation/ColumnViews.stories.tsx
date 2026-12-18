import type { Meta, StoryObj } from '@storybook/react-vite';
import { ColumnView } from '../../hig/navigation';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Navigation/Column Views',
  component: ColumnView,
  tags: ['autodocs'],
  args: { tree: { 'Dự án': { 'Design System': { 'Foundations': { 'Màu.fig': null, 'Chữ.fig': null }, 'Components': { 'Button.fig': null } }, 'Website': { 'index.html': null } }, 'Ảnh': { 'Sự kiện': { 'IMG_01.jpg': null } }, 'Ghi chú.txt': null } },
  parameters: higDocs("Column views", "Duyệt cây phân cấp theo từng cột, kiểu Finder trên Mac."),
} satisfies Meta<typeof ColumnView>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
