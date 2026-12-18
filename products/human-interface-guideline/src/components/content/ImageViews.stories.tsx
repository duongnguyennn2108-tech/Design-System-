import type { Meta, StoryObj } from '@storybook/react-vite';
import { ImageView } from '../../hig/content';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Content/Image Views',
  component: ImageView,
  tags: ['autodocs'],
  args: { alt: 'Ảnh phong cảnh minh hoạ' },
  parameters: higDocs('Image views', 'Hiển thị ảnh, giữ tỉ lệ và luôn có mô tả thay thế.'),
} satisfies Meta<typeof ImageView>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Square: Story = { args: { width: 160, height: 160, radius: 80, index: 4 } };
