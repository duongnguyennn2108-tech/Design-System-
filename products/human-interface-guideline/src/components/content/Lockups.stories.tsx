import type { Meta, StoryObj } from '@storybook/react-vite';
import { Lockup } from '../../hig/content';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Content/Lockups',
  component: Lockup,
  tags: ['autodocs'],
  args: { title: 'Thiết kế với SwiftUI', subtitle: 'Bài học · 24 phút', badge: '▶' },
  parameters: higDocs('Lockups', 'Ghép ảnh, tiêu đề và mô tả thành một khối nội dung có thể bấm.'),
} satisfies Meta<typeof Lockup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Vertical: Story = {};
export const Horizontal: Story = { args: { layout: 'horizontal', index: 3 } };
export const Row: Story = { render: () => <div style={{ display: 'flex', gap: 16 }}>{[0, 1, 2].map((i) => <Lockup key={i} index={i} title={`Tập ${i + 1}`} subtitle="Phenikaa Podcast" />)}</div> };
