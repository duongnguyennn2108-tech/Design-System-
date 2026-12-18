import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProgressIndicator } from '../../hig/content';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Content/Progress Indicators',
  component: ProgressIndicator,
  tags: ['autodocs'],
  args: { value: 45 },
  parameters: higDocs('Progress indicators', 'Cho biết tác vụ đang chạy: thanh tiến trình khi biết thời gian, vòng xoay khi không biết.'),
} satisfies Meta<typeof ProgressIndicator>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Determinate: Story = {};
export const Indeterminate: Story = { args: { value: undefined } };
export const Spinner: Story = { args: { style: 'spinner', label: 'Đang đồng bộ' } };
