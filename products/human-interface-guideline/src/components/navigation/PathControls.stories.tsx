import type { Meta, StoryObj } from '@storybook/react-vite';
import { PathControl } from '../../hig/navigation';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Navigation/Path Controls',
  component: PathControl,
  tags: ['autodocs'],
  args: { path: ['Macintosh HD', 'Users', 'duong', 'Design-System-', 'README.md'] },
  parameters: higDocs("Path controls", "Hiện đường dẫn tới tệp hoặc thư mục; bấm một đoạn để quay về cấp đó."),
} satisfies Meta<typeof PathControl>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
