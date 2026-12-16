import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-dropzone></sakuga-dropzone> duoc dinh nghia trong public/dropzone.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/Crater Dropzone',
  component: SakugaDemo,
  args: {
    html: "<sakuga-dropzone></sakuga-dropzone>",
    events: ["change"],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Dropzone: Story = {};
