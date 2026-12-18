import type { Meta, StoryObj } from '@storybook/react-vite';
import { PopUpButton } from '../../hig/controls';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Controls/Pop-up Buttons',
  component: PopUpButton,
  tags: ['autodocs'],
  args: { label: 'Sắp xếp theo', options: ['Tên', 'Ngày tạo', 'Kích thước', 'Loại'], value: 'Ngày tạo' },
  parameters: higDocs('Pop-up buttons', 'Nút hiện giá trị đang chọn; bấm để mở menu chọn một trong các lựa chọn loại trừ nhau.'),
} satisfies Meta<typeof PopUpButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
