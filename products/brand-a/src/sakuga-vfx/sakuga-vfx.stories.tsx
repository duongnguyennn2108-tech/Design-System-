import { useEffect, useRef, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

type Args = { label?: string; accept?: string };

function SakugaVfx({ label, accept }: Args) {
  const ref = useRef<HTMLElement>(null);
  const [name, setName] = useState<string | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // The dropzone fires `change` with the dropped filename in e.detail.name.
    const onChange = (e: Event) => setName((e as CustomEvent<{ name: string }>).detail.name);
    el.addEventListener('change', onChange);
    return () => el.removeEventListener('change', onChange);
  }, []);

  return (
    <div style={{ display: 'grid', gap: 16, justifyItems: 'start' }}>
      <sakuga-dropzone ref={ref} label={label} accept={accept}></sakuga-dropzone>
      <p data-testid="dropped-name" style={{ color: 'var(--sk-dim)' }}>File: {name ?? 'chưa có'}</p>
    </div>
  );
}

const meta = {
  title: 'Thành phần/sakuga-vfx',
  component: SakugaVfx,
  args: { label: 'Drop file here' },
} satisfies Meta<typeof SakugaVfx>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const ImagesOnly: Story = { args: { label: 'Thả ảnh vào đây', accept: 'image/*' } };
