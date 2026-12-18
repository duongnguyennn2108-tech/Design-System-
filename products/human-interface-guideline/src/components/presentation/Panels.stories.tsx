import type { Meta, StoryObj } from '@storybook/react-vite';
import { Panel } from '../../hig/presentation';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Presentation/Panels',
  component: Panel,
  tags: ['autodocs'],
  args: { title: 'Phông chữ' },
  parameters: higDocs("Panels", "Cửa sổ phụ trên Mac, nổi trên cửa sổ chính để chỉnh thuộc tính của nội dung đang chọn."),
} satisfies Meta<typeof Panel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Standard: Story = {};
export const HUD: Story = { args: { style: 'hud', title: 'Điều chỉnh' } };
