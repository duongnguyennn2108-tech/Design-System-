import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, SegmentedControl } from '../../hig/controls';
import { SearchField, TabBar, Toolbar } from '../../hig/navigation';
import { MenuList } from '../../hig/Menu';

const TABS = [
  { label: 'Nghe ngay', icon: '▶︎' },
  { label: 'Duyệt', icon: '◫' },
  { label: 'Thư viện', icon: '♫', badge: 3 },
  { label: 'Tìm kiếm', icon: '⌕' },
];

const meta = {
  title: 'Components/Liquid Glass/Navigation and Menus',
  tags: ['autodocs'],
  parameters: {
    glass: 'self',
    docs: {
      description: {
        component: `**Liquid Glass** là vật liệu mới của Apple từ iOS 26, được tinh chỉnh tiếp ở iOS 27. Kính trong mờ, làm nhoè và tăng độ bão hoà nội dung phía sau, có vệt sáng ở cạnh trên. Kính tạo thành một lớp riêng cho **điều khiển và điều hướng**, nằm nổi trên nội dung.

Nguyên tắc chính:
- Chỉ dùng kính cho lớp điều khiển và điều hướng (thanh thẻ, thanh công cụ, nút nổi, menu, ô tìm kiếm). Không dùng cho nội dung chính như danh sách, thẻ bài, ảnh.
- Dùng tiết chế: quá nhiều phần tử kính trên một màn hình sẽ làm rối và lấn át nội dung.
- Bỏ nền tự vẽ trên thanh và điều khiển để kính và hiệu ứng mép cuộn của hệ thống hoạt động đúng.
- Kiểm tra với tuỳ chọn của người dùng: iOS 27 có thanh trượt từ **Clear** (trong) tới **Tinted** (mờ, dễ đọc hơn), và tuỳ chọn trợ năng **Giảm độ trong suốt**. Đổi thử bằng nút **Độ đậm kính** trên thanh công cụ của Storybook này. Nút **Liquid Glass** bên cạnh bật giao diện kính cho mọi component.
- Nút hành động chính dùng kính có màu (glassProminent), các nút khác dùng kính thường.

Nguồn: [Apple: Adopting Liquid Glass](https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass), [Apple HIG: Materials](https://developer.apple.com/design/human-interface-guidelines/materials), [MacRumors: Liquid Glass trong iOS 27](https://macrumors.com/2026/06/10/how-liquid-glass-is-changing-in-ios-27).`,
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = {
  render: () => (
    <div className="hig hig-glass-backdrop" style={{ width: 560 }}>
      <Toolbar glass title="Ảnh" search={false} />
      <div style={{ display: 'flex', gap: 12 }}>
        <Button variant="glass">Huỷ</Button>
        <Button variant="glassProminent">Xong</Button>
        <Button variant="glass" size="large" icon="＋">
          Thêm
        </Button>
      </div>
      <SegmentedControl glass options={['Năm', 'Tháng', 'Ngày', 'Tất cả']} value="Tất cả" />
      <SearchField glass showCancel={false} placeholder="Tìm ảnh, địa điểm, người" />
      <div style={{ position: 'relative', height: 230, width: 260 }}>
        <MenuList
          glass
          style={{ top: 0 }}
          items={[
            { label: 'Chia sẻ', icon: '⇪' },
            { label: 'Yêu thích', icon: '♡' },
            { label: 'Sao chép', icon: '⧉' },
            { type: 'separator' },
            { label: 'Xoá', icon: '🗑', destructive: true },
          ]}
        />
      </div>
    </div>
  ),
};

export const GlassButtons: Story = {
  name: 'Glass Buttons',
  render: () => (
    <div className="hig hig-glass-backdrop" style={{ width: 560 }}>
      {(['large', 'medium', 'small'] as const).map((size) => (
        <div key={size} style={{ display: 'flex', gap: 12 }}>
          <Button size={size} variant="glass">Glass</Button>
          <Button size={size} variant="glassProminent">Prominent</Button>
          <Button size={size} variant="glassProminent" role="destructive">Xoá</Button>
          <Button size={size} variant="glass" icon="♡">Thích</Button>
        </div>
      ))}
    </div>
  ),
};

export const FloatingTabBar: Story = { name: 'Floating Tab Bar', render: () => <TabBar glass tabs={TABS} /> };

export const DarkBackground: Story = {
  name: 'Dark Background',
  render: () => (
    <div className="hig hig-glass-backdrop" style={{ width: 560, background: 'linear-gradient(135deg, #1c1c1e, #3a2a5d 60%, #0a3d62)' }}>
      <div className="hig-toolbar hig-toolbar--glass hig-glass hig-glass--dark" role="toolbar" aria-label="Trình phát">
        <span className="hig-toolbar__title" style={{ color: '#fff' }}>Đang phát</span>
        <button type="button" className="hig-toolbar__btn" style={{ color: '#fff' }} aria-label="Lùi">⏮</button>
        <button type="button" className="hig-toolbar__btn" style={{ color: '#fff' }} aria-label="Phát">▶︎</button>
        <button type="button" className="hig-toolbar__btn" style={{ color: '#fff' }} aria-label="Tiến">⏭</button>
      </div>
      <div style={{ display: 'flex', gap: 12 }}>
        <button type="button" className="hig-btn hig-btn--glass hig-btn--medium hig-glass hig-glass--dark hig-glass--interactive">Lời bài hát</button>
        <Button variant="glassProminent">Theo dõi</Button>
      </div>
    </div>
  ),
};
