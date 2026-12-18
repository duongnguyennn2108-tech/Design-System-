import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../../hig/controls';
import { higDocs } from '../../hig/docs';
import { GlassStage } from '../../hig/glass';

const meta = {
  title: 'Components/Controls/Buttons',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Tiếp tục', variant: 'filled', role: 'normal', size: 'medium' },
  argTypes: { variant: { control: 'inline-radio' }, role: { control: 'inline-radio' }, size: { control: 'inline-radio' } },
  parameters: higDocs('Buttons', 'Nút bấm thực hiện ngay một hành động. Kiểu filled dành cho hành động chính, tinted và gray cho hành động phụ, plain cho hành động ít quan trọng.'),
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Filled: Story = {};
export const Tinted: Story = { args: { variant: 'tinted' } };
export const Gray: Story = { args: { variant: 'gray' } };
export const Plain: Story = { args: { variant: 'plain' } };
export const Glass: Story = {
  name: 'Glass (iOS 26+)',
  args: { variant: 'glass' },
  parameters: { glass: 'self' },
  decorators: [(S) => <GlassStage><S /></GlassStage>],
};
export const GlassProminent: Story = {
  name: 'Glass Prominent (iOS 26+)',
  args: { variant: 'glassProminent' },
  parameters: { glass: 'self' },
  decorators: [(S) => <GlassStage><S /></GlassStage>],
};
export const Destructive: Story = { args: { role: 'destructive', children: 'Xoá' } };
export const Disabled: Story = { args: { disabled: true } };
export const AllStyles: Story = {
  name: 'All Styles',
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      {(['large', 'medium', 'small'] as const).map((size) => (
        <div key={size} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <Button size={size}>Filled</Button>
          <Button size={size} variant="tinted">Tinted</Button>
          <Button size={size} variant="gray">Gray</Button>
          <Button size={size} variant="plain">Plain</Button>
          <Button size={size} role="destructive" variant="tinted">Xoá</Button>
        </div>
      ))}
    </div>
  ),
};
