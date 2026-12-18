import type { Meta, StoryObj } from '@storybook/react-vite';
import { SearchField } from '../../hig/navigation';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Navigation/Search Fields',
  component: SearchField,
  tags: ['autodocs'],
  args: { placeholder: 'Tìm kiếm' },
  parameters: higDocs("Search fields", "Ô tìm kiếm có biểu tượng kính lúp, nút xoá và nút Huỷ."),
} satisfies Meta<typeof SearchField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithText: Story = { name: "With Text", args: { value: 'design system' } };
