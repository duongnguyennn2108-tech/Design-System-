import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextView } from '../../hig/controls';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Controls/Text Views',
  component: TextView,
  tags: ['autodocs'],
  args: { placeholder: 'Viết ghi chú…' },
  parameters: higDocs('Text views', 'Vùng văn bản nhiều dòng, có thể sửa hoặc chỉ đọc.'),
} satisfies Meta<typeof TextView>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Editable: Story = {};
export const ReadOnly: Story = { name: 'Read Only', args: { editable: false, value: 'Nội dung chỉ để đọc. Người dùng vẫn có thể chọn và sao chép văn bản.' } };
