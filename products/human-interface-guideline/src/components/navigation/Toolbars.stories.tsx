import type { Meta, StoryObj } from '@storybook/react-vite';
import { NavigationBar, Toolbar } from '../../hig/navigation';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Navigation/Toolbars',
  component: Toolbar,
  tags: ['autodocs'],
  args: { title: 'Tài liệu' },
  parameters: higDocs("Toolbars", "Thanh công cụ chứa các lệnh hay dùng cho màn hình hiện tại. Có kèm thanh điều hướng iOS."),
} satisfies Meta<typeof Toolbar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const MacToolbar: Story = { name: "Mac Toolbar" };
export const IOSNavigationBar: Story = { name: "iOS Navigation Bar", render: () => <NavigationBar /> };
