import { useMutation, useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import FormError from '../components/FormError.tsx'
import QueryContent from '../components/QueryContent.tsx'
import { Button } from '../components/ui/button.tsx'
import { bookingQuery, saveBookingProducts, seatPath, ticketTotal } from '../features/booking/bookingApi.ts'
import BookingHeader from '../features/booking/BookingHeader.tsx'
import BookingSteps from '../features/booking/BookingSteps.tsx'
import HoldTimer from '../features/booking/HoldTimer.tsx'
import ProductPicker from '../features/booking/ProductPicker.tsx'
import type { Booking } from '../features/booking/types.ts'
import { saleProductsQuery } from '../features/cinema/cinemaApi.ts'
import type { SaleProduct } from '../features/cinema/types.ts'
import { schedulePath } from '../features/showtime/schedulePath.ts'
import ShowtimeInfo, { ShowtimeInfoSkeleton } from '../features/showtime/ShowtimeInfo.tsx'
import { useShowtimeDetails } from '../features/showtime/useShowtimeDetails.ts'
import { formatMoney } from '../lib/format.ts'
import { useSecondsLeft } from '../lib/useSecondsLeft.ts'

const MAX_QUANTITY = 10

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
  const { showtime, movie, cinema } = useShowtimeDetails(booking.showtimeId)
  return (
    <div className="mb-8 flex flex-col gap-4">
      <BookingSteps step={2} links={[showtime && schedulePath(showtime), seatPath(booking)]} />
      {showtime ? (
        <ShowtimeInfo showtime={showtime} movie={movie} cinema={cinema} compact />
      ) : (
        <ShowtimeInfoSkeleton compact />
      )}
    </div>
  )
}

function ProductForm({ booking, products }: { booking: Booking; products: SaleProduct[] }) {
  const navigate = useNavigate()
  const secondsLeft = useSecondsLeft(Date.parse(booking.expiresAt))
  const held = Object.fromEntries(booking.products.map(({ productId, quantity }) => [productId, quantity]))
  const [quantities, setQuantities] = useState<Record<string, number>>(held)
  const bookingPath = `/bookings/${booking.id}`

  const save = useMutation({
    mutationFn: (chosen: Record<string, number>) => saveBookingProducts(booking.id, chosen),
    onSuccess: (saved) => {
      if (booking.couponCode && !saved.couponCode) toast.info(`Đơn không còn đủ điều kiện dùng mã ${booking.couponCode}`)
      navigate(bookingPath, { viewTransition: true })
    },
  })

  if (booking.status !== 'PENDING' || secondsLeft === 0 || products.length === 0) {
    return <Navigate to={bookingPath} replace />
  }

  // Phần đơn đang giữ đã trừ khỏi tồn kho
  const items = products.map((product) => {
    const max = Math.min(MAX_QUANTITY, product.stockQuantity + (held[product.id] ?? 0))
    return { product, max, quantity: Math.min(quantities[product.id] ?? 0, max) }
  })
  const chosen = items.filter(({ quantity }) => quantity > 0)
  const total = chosen.reduce((sum, { product, quantity }) => sum + product.price * quantity, ticketTotal(booking))

  return (
    <>
      <ul>
        {items.map(({ product, max, quantity }) => (
          <ProductPicker
            key={product.id}
            product={product}
            quantity={quantity}
            max={max}
            onChange={(next) => setQuantities({ ...quantities, [product.id]: next })}
          />
        ))}
      </ul>
      <div className="sticky bottom-0 -mx-4 flex flex-col gap-4 bg-background p-4">
        <HoldTimer expiresAt={booking.expiresAt} secondsLeft={secondsLeft} />
        <div className="flex items-baseline justify-between gap-4" aria-live="polite">
          <p>Tạm tính</p>
          <p className="text-2xl font-semibold tabular-nums">{formatMoney(total)}</p>
        </div>
        <FormError message={save.error?.message} />
        <Button
          type="button"
          size="lg"
          disabled={save.isPending}
          onClick={() => save.mutate(Object.fromEntries(chosen.map(({ product, quantity }) => [product.id, quantity])))}
        >
          {save.isPending ? 'Đang lưu…' : chosen.length + booking.products.length > 0 ? 'Tiếp tục' : 'Bỏ qua'}
        </Button>
      </div>
    </>
  )
}
