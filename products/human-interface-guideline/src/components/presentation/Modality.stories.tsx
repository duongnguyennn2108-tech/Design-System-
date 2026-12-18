import type { Meta, StoryObj } from '@storybook/react-vite';
import { Modality } from '../../hig/presentation';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Presentation/Modality',
  component: Modality,
  tags: ['autodocs'],
  args: {},
  parameters: higDocs("Modality", "Trình bày modal tách một tác vụ ngắn, có điểm kết thúc rõ ràng, khỏi luồng chính."),
} satisfies Meta<typeof Modality>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
