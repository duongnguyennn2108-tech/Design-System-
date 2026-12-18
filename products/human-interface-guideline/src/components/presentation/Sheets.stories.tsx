import type { Meta, StoryObj } from '@storybook/react-vite';
import { Sheet } from '../../hig/presentation';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Presentation/Sheets',
  component: Sheet,
  tags: ['autodocs'],
  args: { title: 'Ghi chú mới', detent: 'medium' },
  parameters: higDocs("Sheets", "Sheet trượt lên cho một tác vụ có phạm vi rõ ràng. Hỗ trợ nửa màn hình và toàn màn hình."),
} satisfies Meta<typeof Sheet>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Medium: Story = {};
export const Large: Story = { args: { detent: 'large' } };
