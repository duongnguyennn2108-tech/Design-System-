import type { Meta, StoryObj } from '@storybook/react-vite';
import { WebView } from '../../hig/content';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Content/Web Views',
  component: WebView,
  tags: ['autodocs'],
  args: { url: 'phenikaa-uni.edu.vn' },
  parameters: higDocs('Web views', 'Nhúng nội dung web trong app, có nút Xong và hiện địa chỉ.'),
} satisfies Meta<typeof WebView>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
