import type { Meta, StoryObj } from '@storybook/react-vite';
import { Collection } from '../../hig/content';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Content/Collections',
  component: Collection,
  tags: ['autodocs'],
  args: { count: 12, columns: 4 },
  parameters: higDocs('Collections', 'Lưới các mục giống nhau, có thể chọn nhiều.'),
} satisfies Meta<typeof Collection>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Grid: Story = {};
export const ThreeColumns: Story = { args: { count: 9, columns: 3 }, name: 'Three Columns' };
