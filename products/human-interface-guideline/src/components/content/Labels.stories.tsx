import type { Meta, StoryObj } from '@storybook/react-vite';
import { Label } from '../../hig/content';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Content/Labels',
  component: Label,
  tags: ['autodocs'],
  args: { children: 'Chào buổi sáng', textStyle: 'largeTitle' },
  parameters: higDocs('Labels', 'Văn bản tĩnh không sửa được, dùng kiểu chữ động theo bảng Dynamic Type.'),
} satisfies Meta<typeof Label>;
export default meta;
type Story = StoryObj<typeof meta>;

export const LargeTitle: Story = { name: 'Large Title' };
export const Secondary: Story = { args: { textStyle: 'subheadline', color: 'secondary', children: 'Cập nhật 5 phút trước' } };
export const AllTextStyles: Story = { render: () => <div style={{ display: 'grid', gap: 6 }}>{(['largeTitle','title1','title2','title3','headline','body','callout','subheadline','footnote','caption1','caption2'] as const).map((s) => <Label key={s} textStyle={s}>{s}</Label>)}</div>, name: 'All Text Styles' };
