import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router-dom'
import BackLink from '../components/BackLink.tsx'
import ErrorMessage from '../components/ErrorMessage.tsx'
import ImageFrame from '../components/ImageFrame.tsx'
import OfferCard from '../features/promotion/OfferCard.tsx'
import { formatPeriod } from '../features/promotion/period.ts'
import { promotionQuery } from '../features/promotion/promotionApi.ts'
import { isNotFound } from '../lib/apiClient.ts'

export default function PromotionDetailPage() {
  const { id = '' } = useParams()
  const query = useQuery(promotionQuery(id))
  const { data: promotion, isPending, isLoadingError, error } = query
  const notFound = isNotFound(error)

  return (
    <div className="page-container pt-4 pb-16">
      <title>{promotion ? `${promotion.title} | Cinemo` : 'Cinemo'}</title>
      <BackLink to="/promotions">Tất cả ưu đãi</BackLink>
      {isPending && <div className="h-80 rounded bg-muted" role="status" aria-label="Đang tải ưu đãi" />}
      {promotion && (
        <div className="grid items-start gap-x-12 gap-y-8 lg:grid-cols-2">
          {promotion.imageUrl && (
            <ImageFrame title={promotion.title} url={promotion.imageUrl} className="aspect-3/2" loading="eager" />
          )}
          <div>
            <h1 className="mb-4 text-[2.5rem] wrap-anywhere sm:text-[3rem]">{promotion.title}</h1>
            <p className="text-muted-foreground tabular-nums">{formatPeriod(promotion)}</p>
            {promotion.description && (
              <p className="mt-6 whitespace-pre-line wrap-anywhere">{promotion.description}</p>
            )}
            {promotion.coupons.length > 0 && (
              <ul className="mt-8 grid gap-4">
                {promotion.coupons.map((offer) => (
                  <OfferCard key={offer.code} offer={offer} />
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
      {notFound && <h1>Không tìm thấy ưu đãi này</h1>}
      {isLoadingError && !notFound && <ErrorMessage query={query} />}
    </div>
  )
}
