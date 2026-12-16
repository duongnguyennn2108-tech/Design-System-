import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { SakugaAgentStatus } from '../react';

// Code dung trong ung dung (hien o tab Docs > Show code)
const usage = "import { SakugaAgentStatus } from 'products/sakuga-vfx/src/react';\n\nexport function Example() {\n  return (\n    <SakugaAgentStatus\n      onStateChange={(e) => console.log(e.detail)}\n    />\n  );\n}";

const meta = {
  title: 'Sakuga VFX/Agent Status',
  component: SakugaAgentStatus,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: "React component bọc thẻ `<sakuga-agent-status>` (file `public/agent-status.js`, nạp bằng thẻ script thường). Method qua ref: `runTurn()`. Sự kiện có ở tab Actions." },
      source: { code: usage, language: 'tsx' },
    },
  },
  args: {
    onStateChange: fn()
  },
} satisfies Meta<typeof SakugaAgentStatus>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AgentStatus: Story = {};
