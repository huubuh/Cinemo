import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import Pagination from '../../components/Pagination.tsx'
import QueryContent from '../../components/QueryContent.tsx'
import { formatDate, toIsoDate } from '../../lib/date.ts'
import { formatNumber, formatRating } from '../../lib/format.ts'
import { useSession } from '../../lib/session.ts'
import { reviewsQuery } from './reviewApi.ts'
import ReviewButton from './ReviewButton.tsx'
import Stars, { Star } from './Stars.tsx'

export default function MovieReviews({ movieId }: { movieId: string }) {
  const [page, setPage] = useState(0)
  const signedIn = useSession((state) => Boolean(state.session))
  const query = useQuery(reviewsQuery(movieId, page))
  const { data } = query

  return (
    <section className="pt-12 sm:pt-16">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 sm:mb-8">
        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
          <h2>Đánh giá</h2>
          {data?.averageRating != null && (
            <p className="flex items-center gap-2 tabular-nums">
              <Star filled className="size-5" />
              <span className="text-2xl font-semibold">{formatRating(data.averageRating)}</span>
              <span className="text-muted-foreground">{formatNumber(data.reviews.totalElements)} đánh giá</span>
            </p>
          )}
        </div>
        {signedIn && <ReviewButton movieId={movieId} />}
      </div>
      <QueryContent query={query}>
        {({ reviews: { content, totalPages } }) =>
          content.length === 0 ? (
            <p>Chưa có đánh giá nào</p>
          ) : (
            <>
              <ul>
                {content.map((review) => (
                  <li key={review.id} className="border-t border-border py-6">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                      <p className="font-semibold wrap-anywhere">{review.authorName}</p>
                      <Stars rating={review.rating} />
                      <time className="text-sm text-muted-foreground tabular-nums" dateTime={review.createdAt}>
                        {formatDate(toIsoDate(review.createdAt))}
                      </time>
                    </div>
                    {review.comment && (
                      <p className="mt-2 max-w-[70ch] wrap-anywhere whitespace-pre-line">{review.comment}</p>
                    )}
                  </li>
                ))}
              </ul>
              <Pagination page={page} totalPages={totalPages} onChange={setPage} />
            </>
          )
        }
      </QueryContent>
    </section>
  )
}
