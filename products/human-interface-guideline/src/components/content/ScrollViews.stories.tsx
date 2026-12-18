import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScrollView } from '../../hig/content';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Content/Scroll Views',
  component: ScrollView,
  tags: ['autodocs'],
  args: { items: 20 },
  parameters: higDocs('Scroll views', 'Vùng cuộn khi nội dung lớn hơn khung nhìn; có thể cuộn theo trang.'),
} satisfies Meta<typeof ScrollView>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Vertical: Story = {};
export const Paged: Story = { args: { paged: true } };
