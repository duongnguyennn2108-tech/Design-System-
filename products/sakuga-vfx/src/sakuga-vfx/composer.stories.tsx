import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-composer> duoc dinh nghia trong public/composer.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/Composer',
  component: SakugaDemo,
  args: {
    html: "<sakuga-composer placeholder=\"Hỏi gì đó...\"></sakuga-composer>",
    events: ["send"],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Composer: Story = {};
