import { useMutation, useQuery } from '@tanstack/react-query'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import FormError from '../components/FormError.tsx'
import QueryContent from '../components/QueryContent.tsx'
import { Button } from '../components/ui/button.tsx'
import { bookingQuery, saveBookingProducts, seatPath, ticketTotal } from '../features/booking/bookingApi.ts'
import { notifyLostCoupon } from '../features/booking/notifyLostCoupon.ts'
import BookingHeader from '../features/booking/BookingHeader.tsx'
import BookingSteps from '../features/booking/BookingSteps.tsx'
import HoldTimer from '../features/booking/HoldTimer.tsx'
import ProductList from '../features/booking/ProductList.tsx'
import type { Booking } from '../features/booking/types.ts'
import { useProductPicks } from '../features/booking/useProductPicks.ts'
import { saleProductsQuery } from '../features/cinema/cinemaApi.ts'
import type { SaleProduct } from '../features/cinema/types.ts'
import { schedulePath } from '../features/showtime/schedulePath.ts'
import { showtimeQuery } from '../features/showtime/showtimeApi.ts'
import ShowtimeSummary from '../features/showtime/ShowtimeSummary.tsx'
import { formatMoney } from '../lib/format.ts'
import { useSecondsLeft } from '../lib/useSecondsLeft.ts'

export default function BookingProductsPage() {
  const { id = '' } = useParams()
  const query = useQuery(bookingQuery(id))
  const booking = query.data
  const products = useQuery({ ...saleProductsQuery(booking?.cinemaId ?? ''), enabled: Boolean(booking) })

  return (
    <>
      <title>Bắp nước | Cinemo</title>
      <BookingHeader />
      <div className="mx-auto max-w-152 px-4 pt-2">
        {booking && <ShowtimeBar booking={booking} />}
        <h1 className="mb-4 text-[2.5rem]">Bắp nước</h1>
        <QueryContent query={query}>
          {(data) => (
            <QueryContent query={products}>{(items) => <ProductForm booking={data} products={items} />}</QueryContent>
          )}
        </QueryContent>
      </div>
    </>
  )
}

function ShowtimeBar({ booking }: { booking: Booking }) {
  const { data: showtime } = useQuery(showtimeQuery(booking.showtimeId))
  return (
    <div className="mb-8 flex flex-col gap-4">
      <BookingSteps step={2} links={[showtime && schedulePath(showtime), seatPath(booking)]} />
      <ShowtimeSummary id={booking.showtimeId} compact />
    </div>
  )
}

function ProductForm({ booking, products }: { booking: Booking; products: SaleProduct[] }) {
  const navigate = useNavigate()
  const secondsLeft = useSecondsLeft(Date.parse(booking.expiresAt))
  const held = Object.fromEntries(booking.products.map(({ productId, quantity }) => [productId, quantity]))
  const { items, chosen, total, picked, pick } = useProductPicks(products, held)
  const bookingPath = `/bookings/${booking.id}`

  const save = useMutation({
    mutationFn: () => saveBookingProducts(booking.id, picked),
    onSuccess: (saved) => {
      notifyLostCoupon(booking, saved)
      navigate(bookingPath, { viewTransition: true })
    },
  })

  if (booking.status !== 'PENDING' || secondsLeft === 0 || products.length === 0) {
    return <Navigate to={bookingPath} replace />
  }

  return (
    <>
      <ProductList items={items} pick={pick} />
      <div className="sticky bottom-0 -mx-4 flex flex-col gap-4 bg-background p-4">
        <HoldTimer expiresAt={booking.expiresAt} secondsLeft={secondsLeft} />
        <div className="flex items-baseline justify-between gap-4" aria-live="polite">
          <p>Tạm tính</p>
          <p className="text-2xl font-semibold tabular-nums">{formatMoney(ticketTotal(booking) + total)}</p>
        </div>
        <FormError message={save.error?.message} />
        <Button
          type="button"
          size="lg"
          disabled={save.isPending}
          onClick={() => save.mutate()}
        >
          {save.isPending ? 'Đang lưu…' : chosen.length + booking.products.length > 0 ? 'Tiếp tục' : 'Bỏ qua'}
        </Button>
      </div>
    </>
  )
}
