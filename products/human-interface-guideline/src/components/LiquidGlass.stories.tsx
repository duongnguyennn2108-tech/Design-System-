import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Button,
  ComboBox,
  DigitEntry,
  PopUpButton,
  PullDownButton,
  SegmentedControl,
  Slider,
  Stepper,
  TextField,
  Toggle,
  TokenField,
  VirtualKeyboard,
  Picker,
} from '../hig/controls';
import { GlassCircleButton, GlassPanel, GlassStage, GlassTabBar } from '../hig/glass';
import { higDocs } from '../hig/docs';

const INTRO = [
  'Liquid Glass là chất liệu giao diện Apple giới thiệu từ iOS 26 và dùng tiếp trên iOS 27: lớp kính trong, làm mờ và tăng độ bão hoà nội dung phía sau, có viền sáng ở mép và phản ứng khi chạm (phóng to, sáng lên).',
  '**Cách dùng trong Storybook này**',
  '- Bấm nút **Liquid Glass** trên thanh công cụ phía trên để xem *mọi* component ở giao diện kính (nền sáng hoặc nền tối).',
  '- Trong code: bọc component bằng `<GlassStage>` (hoặc thêm class `hig-glass-on` cho khung chứa); dùng `variant="glass"` / `"glassProminent"` cho nút; `<GlassPanel>`, `<GlassTabBar>`, `<GlassCircleButton>` cho thanh tab, toolbar.',
  '- Kính dành cho lớp điều hướng và điều khiển nổi phía trên nội dung (thanh tab, toolbar, menu, nút nổi). Không phủ kính lên chính nội dung, không chồng kính lên kính.',
  '- Tôn trọng cài đặt **Giảm độ trong suốt**: CSS tự chuyển sang nền gần như đặc (`prefers-reduced-transparency`).',
].join('\n');

const meta = {
  title: 'Components/Liquid Glass/Controls',
  tags: ['autodocs'],
  parameters: { glass: 'self', layout: 'padded', ...higDocs('Materials', INTRO) },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function AllControls() {
  return (
    <div style={{ display: 'grid', gap: 28, justifyItems: 'start', width: '100%', maxWidth: 760 }}>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        <Button variant="glassProminent">Tiếp tục</Button>
        <Button variant="glass">Huỷ</Button>
        <Button variant="tinted">Tinted</Button>
        <Button variant="gray">Gray</Button>
        <Button variant="glass" role="destructive">
          Xoá
        </Button>
        <PopUpButton options={['Hôm nay', 'Tuần này', 'Tháng này']} />
        <PullDownButton label="Thêm" items={[{ label: 'Ảnh' }, { label: 'Tệp' }, { type: 'separator' }, { label: 'Xoá', destructive: true }]} />
      </div>
      <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', alignItems: 'center' }}>
        <SegmentedControl options={['Ngày', 'Tuần', 'Tháng', 'Năm']} value="Tuần" />
        <Toggle label="Wi‑Fi" checked />
        <Stepper value={3} />
      </div>
      <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', alignItems: 'center' }}>
        <Slider value={65} />
        <TextField placeholder="Tìm kiếm" value="Liquid Glass" grouped />
      </div>
      <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <ComboBox suggestions={['12', '14', '17', '20', '24']} value="17" />
        <TokenField tokens={['An', 'Bình']} />
        <Picker options={['07:00', '07:30', '08:00', '08:30', '09:00']} value="08:00" />
      </div>
      <DigitEntry />
      <VirtualKeyboard />
    </div>
  );
}

/** Tat ca control nhom Controls o giao dien kinh, nen sang. */
export const AllControlsLight: Story = {
  name: 'Tất cả control – nền sáng',
  render: () => (
    <GlassStage mode="light">
      <AllControls />
    </GlassStage>
  ),
};

/** Tat ca control o giao dien kinh, nen toi. */
export const AllControlsDark: Story = {
  name: 'Tất cả control – nền tối',
  render: () => (
    <GlassStage mode="dark">
      <AllControls />
    </GlassStage>
  ),
};

/** Nut kinh: glass va glassProminent, cac co. Bam giu de thay nut phong to va sang len. */
export const GlassButtons: Story = {
  name: 'Nút kính',
  render: () => (
    <GlassStage>
      <div style={{ display: 'grid', gap: 16 }}>
        {(['large', 'medium', 'small'] as const).map((size) => (
          <div key={size} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <Button size={size} variant="glassProminent">
              Glass Prominent
            </Button>
            <Button size={size} variant="glass">
              Glass
            </Button>
            <Button size={size} variant="glass" role="destructive">
              Xoá
            </Button>
            <Button size={size} variant="glass" disabled>
              Tắt
            </Button>
          </div>
        ))}
      </div>
    </GlassStage>
  ),
};

function TabBarDemo({ mode }: { mode: 'light' | 'dark' }) {
  const [tab, setTab] = useState(0);
  return (
    <GlassStage mode={mode} style={{ minHeight: 520, alignItems: 'stretch', padding: 20 }}>
      <div style={{ position: 'relative', width: 390, height: 480, margin: '0 auto' }}>
        {/* Toolbar noi phia tren */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <GlassCircleButton icon="‹" label="Quay lại" />
          <GlassPanel radius={999} style={{ display: 'flex', gap: 4, padding: 4 }}>
            <button type="button" className="hig-glass-circle" style={{ background: 'transparent', width: 40, height: 40 }} aria-label="Chia sẻ">
              ⇪
            </button>
            <button type="button" className="hig-glass-circle" style={{ background: 'transparent', width: 40, height: 40 }} aria-label="Yêu thích">
              ♡
            </button>
          </GlassPanel>
        </div>
        <div style={{ position: 'absolute', top: 72, left: 0, right: 0 }}>
          <div style={{ fontSize: 34, fontWeight: 700 }}>Thư viện</div>
          <div style={{ color: 'var(--hig-label-2)', fontSize: 15 }}>Nội dung cuộn phía sau thanh tab, kính làm mờ và giữ màu.</div>
        </div>
        {/* Noi dung (anh bia) chay xuong duoi thanh tab de thay kinh lam mo */}
        <div style={{ position: 'absolute', top: 168, left: 0, right: 0, bottom: 0, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, alignContent: 'start', overflow: 'hidden' }}>
          {['#ff375f', '#ff9f0a', '#30d158', '#64d2ff', '#5e5ce6', '#bf5af2', '#ffd60a', '#0a84ff', '#ff453a', '#32ade6', '#ac8e68', '#66d4cf'].map((c, i) => (
            <div key={c} style={{ aspectRatio: '1', borderRadius: 14, background: `linear-gradient(${i * 40}deg, ${c}, color-mix(in srgb, ${c} 40%, #fff))` }} />
          ))}
        </div>
        {/* Thanh tab noi + nut tim kiem tach rieng (bo cuc iOS 26/27) */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, display: 'flex', gap: 10, alignItems: 'center', justifyContent: 'center' }}>
          <GlassTabBar
            selected={tab}
            onSelect={setTab}
            items={[
              { icon: '⌂', label: 'Trang chủ' },
              { icon: '▶︎', label: 'Mới' },
              { icon: '♫', label: 'Thư viện' },
            ]}
          />
          <GlassCircleButton icon="⌕" label="Tìm kiếm" />
        </div>
      </div>
    </GlassStage>
  );
}

/** Bo cuc dieu huong Liquid Glass: toolbar va thanh tab noi tren noi dung. */
export const TabBarAndToolbar: Story = {
  name: 'Thanh tab & toolbar – nền sáng',
  render: () => <TabBarDemo mode="light" />,
};
export const TabBarAndToolbarDark: Story = {
  name: 'Thanh tab & toolbar – nền tối',
  render: () => <TabBarDemo mode="dark" />,
};
