import type { Meta, StoryObj } from '@storybook/react-vite';
import { PullDownButton } from '../../hig/controls';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Controls/Pull-down Buttons',
  component: PullDownButton,
  tags: ['autodocs'],
  args: {
    label: 'Thêm',
    items: [
      { label: 'Ảnh', icon: '🖼' },
      { label: 'Tệp', icon: '📄' },
      { label: 'Liên kết', icon: '🔗' },
      { type: 'separator' },
      { label: 'Xoá bản nháp', destructive: true, icon: '🗑' },
    ],
  },
  parameters: higDocs('Pull-down buttons', 'Nút mở menu các hành động liên quan đến nhau. Khác với pop-up button, nút này không giữ giá trị đã chọn.'),
} satisfies Meta<typeof PullDownButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
