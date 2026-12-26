import { useQuery } from '@tanstack/react-query'
import QueryContent from '../components/QueryContent.tsx'
import PromotionCard from '../features/promotion/PromotionCard.tsx'
import { promotionsQuery } from '../features/promotion/promotionApi.ts'

export default function PromotionsPage() {
  const query = useQuery(promotionsQuery)

  return (
    <div className="page-container pt-8 pb-16">
      <title>Ưu đãi | Cinemo</title>
      <h1 className="mb-8 text-[3rem] sm:mb-12 sm:text-[4rem] lg:text-[6rem]">Ưu đãi</h1>
      <QueryContent query={query} emptyText="Chưa có ưu đãi nào">
        {(promotions) => (
          <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {promotions.map((promotion) => (
              <li key={promotion.id}>
                <PromotionCard promotion={promotion} />
              </li>
            ))}
          </ul>
        )}
      </QueryContent>
    </div>
  )
}
