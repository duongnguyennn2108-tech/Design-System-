import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '../../hig/content';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Content/Boxes',
  component: Box,
  tags: ['autodocs'],
  args: { title: 'Thông tin chung', children: 'Box nhóm các nội dung liên quan vào một vùng có nền riêng.' },
  parameters: higDocs('Boxes', 'Khung nhóm nội dung liên quan, có tiêu đề tuỳ chọn.'),
} satisfies Meta<typeof Box>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithoutTitle: Story = { args: { title: undefined }, name: 'Without Title' };
