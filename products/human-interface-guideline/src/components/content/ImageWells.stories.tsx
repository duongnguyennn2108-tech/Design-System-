import type { Meta, StoryObj } from '@storybook/react-vite';
import { ImageWell } from '../../hig/content';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Content/Image Wells',
  component: ImageWell,
  tags: ['autodocs'],
  args: { label: 'Ảnh đại diện' },
  parameters: higDocs('Image wells', 'Ô ảnh có thể sửa: kéo thả hoặc bấm để chọn ảnh mới.'),
} satisfies Meta<typeof ImageWell>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
