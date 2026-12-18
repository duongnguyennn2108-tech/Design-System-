import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField } from '../../hig/controls';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Controls/Text Fields',
  component: TextField,
  tags: ['autodocs'],
  args: { label: 'Email', placeholder: 'ten@vidu.com' },
  parameters: higDocs('Text fields', 'Ô nhập một dòng văn bản ngắn. Nhãn luôn hiện để người dùng không mất thông tin khi placeholder biến mất.'),
} satisfies Meta<typeof TextField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithValue: Story = { name: 'With Value', args: { value: 'duong@phenikaa.com' } };
export const Secure: Story = { args: { label: 'Mật khẩu', placeholder: 'Bắt buộc', secure: true, hint: 'Ít nhất 8 ký tự.' } };
export const Error: Story = { args: { value: 'duong@', error: 'Email chưa đúng định dạng.' } };
export const Disabled: Story = { args: { value: 'Không sửa được', disabled: true } };
