import type { Meta, StoryObj } from '@storybook/react-vite';
import { List, Table as DataTable } from '../../hig/content';
import { higDocs } from '../../hig/docs';

const meta = {
  title: 'Components/Content/Lists and Tables',
  component: List,
  tags: ['autodocs'],
  args: { header: 'Cài đặt', rows: [{ title: 'Chế độ máy bay', icon: '✈︎', iconColor: '#ff9500' }, { title: 'Wi‑Fi', detail: 'Phenikaa', icon: '◠', chevron: true }, { title: 'Bluetooth', detail: 'Bật', icon: 'ᛒ', chevron: true }, { title: 'Di động', icon: '▂▄▆', iconColor: '#34c759', chevron: true }], footer: 'Các thiết lập kết nối của thiết bị.' },
  parameters: higDocs('Lists and tables', 'Danh sách nhóm (grouped list) kiểu iOS và bảng dữ liệu kiểu macOS có thể sắp xếp.'),
} satisfies Meta<typeof List>;
export default meta;
type Story = StoryObj<typeof meta>;

export const GroupedList: Story = { name: 'Grouped List' };
export const Table: Story = { name: 'Table', render: () => <DataTable columns={['Tên', 'Loại', 'Dung lượng']} rows={[['Báo cáo.pdf', 'PDF', '2,4 MB'], ['Ảnh bìa.png', 'Ảnh', '840 KB'], ['Ngân sách.xlsx', 'Bảng tính', '120 KB'], ['Ghi chú.txt', 'Văn bản', '4 KB']]} /> };
