import type { Meta, StoryObj } from '@storybook/react-vite';
import { Chart } from '../../hig/content';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Content/Charts',
  component: Chart,
  tags: ['autodocs'],
  args: { type: 'bar', unit: 'bước', data: [{ label: 'T2', value: 6200 }, { label: 'T3', value: 8400 }, { label: 'T4', value: 7100 }, { label: 'T5', value: 9800 }, { label: 'T6', value: 5600 }, { label: 'T7', value: 11200 }, { label: 'CN', value: 4300 }] },
  parameters: higDocs('Charts', 'Biểu đồ đơn giản, có tiêu đề, giá trị tóm tắt và mô tả cho VoiceOver.'),
} satisfies Meta<typeof Chart>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Bar: Story = {};
export const Line: Story = { args: { type: 'line', color: 'var(--hig-red)', title: 'Nhịp tim', unit: 'BPM', data: [{ label: '6h', value: 62 }, { label: '9h', value: 88 }, { label: '12h', value: 74 }, { label: '15h', value: 96 }, { label: '18h', value: 81 }, { label: '21h', value: 66 }] } };
