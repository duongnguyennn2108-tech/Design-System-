import type { Meta, StoryObj } from '@storybook/react-vite';
import { EditMenu } from '../../hig/menus';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Menus/Edit Menus',
  component: EditMenu,
  tags: ['autodocs'],
  args: {},
  parameters: higDocs("Edit menus", "Menu sửa văn bản hiện cạnh vùng chọn: Cắt, Sao chép, Dán…"),
} satisfies Meta<typeof EditMenu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
