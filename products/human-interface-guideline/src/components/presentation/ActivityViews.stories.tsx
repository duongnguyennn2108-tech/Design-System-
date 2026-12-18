import type { Meta, StoryObj } from '@storybook/react-vite';
import { ActivityView } from '../../hig/presentation';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Presentation/Activity Views',
  component: ActivityView,
  tags: ['autodocs'],
  args: { item: 'Báo cáo quý 3.pdf' },
  parameters: higDocs("Activity views", "Bảng chia sẻ của hệ thống: người liên hệ, app và các tác vụ cho nội dung đang xem."),
} satisfies Meta<typeof ActivityView>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
