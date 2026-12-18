import type { Meta, StoryObj } from '@storybook/react-vite';
import { Window } from '../../hig/presentation';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Presentation/Windows',
  component: Window,
  tags: ['autodocs'],
  args: { title: 'Design System', active: true },
  parameters: higDocs("Windows", "Cửa sổ của app trên Mac và iPad. Cửa sổ đang dùng nổi bật hơn cửa sổ phía sau."),
} satisfies Meta<typeof Window>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Active: Story = {};
export const Inactive: Story = { args: { active: false } };
