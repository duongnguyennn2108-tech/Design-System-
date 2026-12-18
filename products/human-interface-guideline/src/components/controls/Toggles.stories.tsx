import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toggle } from '../../hig/controls';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Controls/Toggles',
  component: Toggle,
  tags: ['autodocs'],
  args: { label: 'Wi‑Fi', checked: true },
  parameters: higDocs('Toggles', 'Công tắc bật/tắt cho một cặp trạng thái đối lập. Trên iOS dùng dạng switch trong danh sách, trên Mac dùng checkbox.'),
} satisfies Meta<typeof Toggle>;
export default meta;
type Story = StoryObj<typeof meta>;

export const On: Story = {};
export const Off: Story = { args: { checked: false } };
export const Disabled: Story = { args: { disabled: true } };
export const Checkbox: Story = { args: { style: 'checkbox', label: 'Hiện thanh trạng thái' } };
