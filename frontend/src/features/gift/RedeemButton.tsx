import { toast } from 'sonner'
import ConfirmButton from '../../components/ConfirmButton.tsx'
import { formatNumber } from '../../lib/format.ts'
import { redeemGift } from './giftApi.ts'
import type { Gift } from './types.ts'

export default function RedeemButton({ gift, points }: { gift: Gift; points: number }) {
  const missing = gift.pointsRequired - points
  const blocked = gift.stockQuantity === 0 ? 'Hết quà' : missing > 0 && `Thiếu ${formatNumber(missing)} điểm`
  if (blocked) return <p className="mt-3 flex min-h-11 items-center text-muted-foreground tabular-nums">{blocked}</p>
  return (
    <ConfirmButton
      className="mt-3"
      variant="default"
      confirmVariant="default"
      title={`Đổi ${formatNumber(gift.pointsRequired)} điểm lấy ${gift.name}?`}
      keepLabel="Để sau"
      label="Đổi quà"
      pendingLabel="Đang đổi…"
      action={async () => {
        await redeemGift(gift.id)
        toast.success(`Đã đổi ${gift.name}`)
      }}
    />
  )
}
