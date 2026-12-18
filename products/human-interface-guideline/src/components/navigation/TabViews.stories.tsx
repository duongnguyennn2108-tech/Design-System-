import type { Meta, StoryObj } from '@storybook/react-vite';
import { TabView } from '../../hig/navigation';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Navigation/Tab Views',
  component: TabView,
  tags: ['autodocs'],
  args: { tabs: [{ label: 'Chung', content: 'Tên máy, phiên bản hệ điều hành và dung lượng.' }, { label: 'Hiển thị', content: 'Độ phân giải, độ sáng và Night Shift.' }, { label: 'Âm thanh', content: 'Âm lượng đầu ra và thiết bị đầu vào.' }] },
  parameters: higDocs("Tab views", "Nhóm nhiều bảng nội dung liên quan trong cùng một khung, kiểu macOS."),
} satisfies Meta<typeof TabView>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
