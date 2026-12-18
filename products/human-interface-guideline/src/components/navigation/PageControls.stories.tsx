import type { Meta, StoryObj } from '@storybook/react-vite';
import { PageControl } from '../../hig/navigation';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Navigation/Page Controls',
  component: PageControl,
  tags: ['autodocs'],
  args: { pages: 5, current: 0 },
  parameters: higDocs("Page controls", "Dãy chấm cho biết đang ở trang nào trong một chuỗi trang ngang."),
} satisfies Meta<typeof PageControl>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const ThreePages: Story = { name: "Three Pages", args: { pages: 3, current: 1 } };
