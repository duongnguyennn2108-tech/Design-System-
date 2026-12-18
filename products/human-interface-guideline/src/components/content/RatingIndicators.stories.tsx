import type { Meta, StoryObj } from '@storybook/react-vite';
import { RatingIndicator } from '../../hig/content';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Content/Rating Indicators',
  component: RatingIndicator,
  tags: ['autodocs'],
  args: { value: 4 },
  parameters: higDocs('Rating indicators', 'Hiện hoặc nhập đánh giá bằng sao.'),
} satisfies Meta<typeof RatingIndicator>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Editable: Story = {};
export const ReadOnly: Story = { args: { editable: false, value: 3 }, name: 'Read Only' };
