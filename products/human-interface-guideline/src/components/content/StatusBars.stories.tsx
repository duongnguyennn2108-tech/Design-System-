import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatusBar } from '../../hig/content';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Content/Status Bars',
  component: StatusBar,
  tags: ['autodocs'],
  args: { time: '9:41', battery: 80 },
  parameters: higDocs('Status bars', 'Thanh trạng thái ở đỉnh màn hình: giờ, sóng, pin. Chọn kiểu sáng/tối theo nền phía sau.'),
} satisfies Meta<typeof StatusBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Light: Story = {};
export const Dark: Story = { args: { appearance: 'dark' } };
