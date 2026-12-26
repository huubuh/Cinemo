import { toast } from 'sonner'
import { Button } from '../../components/ui/button.tsx'
import { formatLastDay } from './period.ts'
import { formatDiscount, formatMinOrder } from './promotionApi.ts'
import type { Offer } from './types.ts'

export default function OfferCard({ offer }: { offer: Offer }) {
  const terms = [
    formatMinOrder(offer),
    offer.perUserLimit && `Mỗi khách ${offer.perUserLimit} lượt`,
    `Đến hết ${formatLastDay(offer.endsAt)}`,
  ].filter(Boolean)

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(offer.code)
      toast.success(`Đã sao chép ${offer.code}`)
    } catch {
      toast.error('Không sao chép được mã')
    }
  }

  return (
    <li className="flex items-center gap-4 rounded bg-card p-6">
      <div className="min-w-0 flex-1">
        <p className="text-xl font-semibold wrap-anywhere">{offer.code}</p>
        <p className="mt-1">{formatDiscount(offer)}</p>
        <p className="mt-1 flex flex-wrap gap-x-4 text-sm/normal text-muted-foreground">
          {terms.map((term) => (
            <span key={term}>{term}</span>
          ))}
        </p>
      </div>
      <Button type="button" variant="outline" onClick={copyCode}>
        Sao chép
      </Button>
    </li>
  )
}
