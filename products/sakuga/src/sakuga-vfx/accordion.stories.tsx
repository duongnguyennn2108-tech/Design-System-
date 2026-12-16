import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-accordion> duoc dinh nghia trong public/accordion.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/Accordion',
  component: SakugaDemo,
  args: {
    html: "<sakuga-accordion heading=\"Tool trace · 3 bước\"></sakuga-accordion>",
    events: ["toggle"],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Accordion: Story = {};
