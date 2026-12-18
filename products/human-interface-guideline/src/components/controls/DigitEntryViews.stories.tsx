import type { Meta, StoryObj } from '@storybook/react-vite';
import { DigitEntry } from '../../hig/controls';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Controls/Digit Entry Views',
  component: DigitEntry,
  tags: ['autodocs'],
  parameters: higDocs('Digit entry views', 'Màn nhập dãy số ngắn như mã PIN hoặc mã xác thực. Luôn nói rõ vì sao cần nhập.'),
} satisfies Meta<typeof DigitEntry>;
export default meta;
type Story = StoryObj<typeof meta>;

export const VerificationCode: Story = { name: 'Verification Code' };
export const SecurePin: Story = { name: 'Secure PIN', args: { title: 'Nhập mã PIN', length: 4, secure: true } };
