import type { Meta, StoryObj } from '@storybook/react-vite';
import { Disclosure } from '../../hig/controls';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Controls/Disclosure Controls',
  component: Disclosure,
  tags: ['autodocs'],
  args: { label: 'Tuỳ chọn nâng cao', children: 'Proxy, DNS và các thiết lập mạng khác chỉ hiện khi cần.' },
  parameters: higDocs('Disclosure controls', 'Nút tam giác mở/đóng để ẩn chi tiết cho đến khi người dùng cần.'),
} satisfies Meta<typeof Disclosure>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Collapsed: Story = {};
export const Expanded: Story = { args: { defaultOpen: true } };
