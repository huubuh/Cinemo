import { Link } from 'react-router-dom'
import ImageFrame from '../../components/ImageFrame.tsx'
import { formatPeriod } from './period.ts'
import type { Promotion } from './types.ts'

export default function PromotionCard({ promotion }: { promotion: Promotion }) {
  return (
    <Link to={`/promotions/${promotion.id}`} className="group block">
      <div className="mb-4 overflow-hidden rounded">
        <ImageFrame
          title=""
          url={promotion.imageUrl}
          className="aspect-3/2 transition-transform duration-200 ease-out group-hover:scale-104"
        />
      </div>
      <p className="mb-1 line-clamp-2 text-xl/snug font-semibold group-hover:text-primary">{promotion.title}</p>
      <p className="text-sm/normal text-muted-foreground tabular-nums">{formatPeriod(promotion)}</p>
    </Link>
  )
}
