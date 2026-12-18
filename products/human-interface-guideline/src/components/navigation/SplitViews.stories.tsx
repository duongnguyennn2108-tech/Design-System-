import type { Meta, StoryObj } from '@storybook/react-vite';
import { SplitView } from '../../hig/navigation';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Navigation/Split Views',
  component: SplitView,
  tags: ['autodocs'],
  args: { columns: 3 },
  parameters: higDocs("Split views", "Chia màn hình thành 2-3 cột: thanh bên, danh sách và chi tiết."),
} satisfies Meta<typeof SplitView>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ThreeColumns: Story = { name: "Three Columns" };
export const TwoColumns: Story = { name: "Two Columns", args: { columns: 2 } };
