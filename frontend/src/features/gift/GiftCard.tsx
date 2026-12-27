import type { ReactNode } from 'react'
import ImageFrame from '../../components/ImageFrame.tsx'
import { formatNumber } from '../../lib/format.ts'
import type { Gift } from './types.ts'

export default function GiftCard({ gift, action }: { gift: Gift; action?: ReactNode }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded bg-card">
      <ImageFrame title="" url={gift.imageUrl} className="aspect-4/3 rounded-none object-contain p-4" />
      <div className="flex flex-1 flex-col p-4">
        <p className="font-semibold wrap-anywhere">{gift.name}</p>
        {gift.description && <p className="text-sm/normal text-muted-foreground">{gift.description}</p>}
        <p className="mt-auto pt-3 tabular-nums">
          <span className="text-xl font-semibold">{formatNumber(gift.pointsRequired)}</span> điểm
        </p>
        {action}
      </div>
    </article>
  )
}
