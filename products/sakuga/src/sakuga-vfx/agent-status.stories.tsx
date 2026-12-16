import type { Meta, StoryObj } from '@storybook/react-vite';
import { SakugaDemo } from './SakugaDemo';

// <sakuga-agent-status></sakuga-agent-status> duoc dinh nghia trong public/agent-status.js (nap bang the script thuong trong preview-head.html).
const meta = {
  title: 'Sakuga VFX/Agent Status',
  component: SakugaDemo,
  args: {
    html: "<sakuga-agent-status></sakuga-agent-status>",
    events: ["statechange"],
  },
} satisfies Meta<typeof SakugaDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AgentStatus: Story = {};
