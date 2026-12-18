import type { Meta, StoryObj } from '@storybook/react-vite';
import { VirtualKeyboard } from '../../hig/controls';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Controls/Virtual Keyboards',
  component: VirtualKeyboard,
  tags: ['autodocs'],
  args: { returnKey: 'Tìm' },
  parameters: higDocs('Virtual keyboards', 'Bàn phím ảo. Chọn đúng loại bàn phím và nhãn phím Return theo ngữ cảnh (Tìm, Gửi, Xong…).'),
} satisfies Meta<typeof VirtualKeyboard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Search: Story = {};
export const Send: Story = { args: { returnKey: 'Gửi' } };
