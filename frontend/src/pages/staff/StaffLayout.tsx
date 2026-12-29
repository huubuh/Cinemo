import { ClockIcon, HandPlatterIcon, PackagePlusIcon, QrCodeIcon, ShoppingCartIcon, Undo2Icon } from 'lucide-react'
import SideLayout, { type SideLink } from '../SideLayout.tsx'

const LINKS: SideLink[] = [
  ['/staff/sell', 'Bán hàng', ShoppingCartIcon],
  ['/staff/check-in', 'Soát vé', QrCodeIcon],
  ['/staff/delivery', 'Giao hàng', HandPlatterIcon],
  ['/staff/refund', 'Hủy đơn', Undo2Icon],
  ['/staff/stock', 'Nhập hàng', PackagePlusIcon],
  ['/staff/shift', 'Ca làm', ClockIcon],
]

export default function StaffLayout() {
  return <SideLayout home="/staff" label="Menu quầy" links={LINKS} />
}
