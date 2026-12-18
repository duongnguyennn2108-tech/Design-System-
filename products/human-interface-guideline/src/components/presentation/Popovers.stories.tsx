import type { Meta, StoryObj } from '@storybook/react-vite';
import { Popover } from '../../hig/presentation';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Presentation/Popovers',
  component: Popover,
  tags: ['autodocs'],
  args: { title: 'Định dạng' },
  parameters: higDocs("Popovers", "Lớp nổi trỏ vào điều khiển đã mở nó, hợp với iPad và Mac. Bấm ra ngoài để đóng."),
} satisfies Meta<typeof Popover>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
