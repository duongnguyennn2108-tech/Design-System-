import type { Meta, StoryObj } from '@storybook/react-vite';
import { TokenField } from '../../hig/controls';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Controls/Token Fields',
  component: TokenField,
  tags: ['autodocs'],
  args: { tokens: ['An Nguyễn', 'Bình Trần'] },
  parameters: higDocs('Token fields', 'Ô nhập biến chữ thành token có thể chọn, xoá, dùng cho người nhận hoặc thẻ.'),
} satisfies Meta<typeof TokenField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { args: { tokens: [] } };
