import type { Meta, StoryObj } from '@storybook/react-vite';
import { Searching } from '../../hig/navigation';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Navigation/Searching',
  component: Searching,
  tags: ['autodocs'],
  args: { items: ['Báo cáo quý 3', 'Báo cáo tài chính', 'Logo Phenikaa', 'Hướng dẫn thương hiệu', 'Ảnh sự kiện', 'Kế hoạch tuyển sinh'] },
  parameters: higDocs("Searching", "Mẫu trải nghiệm tìm kiếm: tìm gần đây, phạm vi tìm, kết quả tô sáng và trạng thái không có kết quả."),
} satisfies Meta<typeof Searching>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
