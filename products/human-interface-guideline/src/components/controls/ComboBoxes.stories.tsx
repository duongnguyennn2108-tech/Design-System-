import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComboBox } from '../../hig/controls';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Controls/Combo Boxes',
  component: ComboBox,
  tags: ['autodocs'],
  args: { suggestions: ['12', '14', '17', '20', '24', '32'], value: '17' },
  parameters: higDocs('Combo boxes', 'Ô nhập kèm danh sách gợi ý: người dùng chọn một gợi ý hoặc tự gõ giá trị khác.'),
} satisfies Meta<typeof ComboBox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
