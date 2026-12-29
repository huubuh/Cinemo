import { useQuery } from '@tanstack/react-query'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import BackLink from '../components/BackLink.tsx'
import ErrorMessage from '../components/ErrorMessage.tsx'
import { Button } from '../components/ui/button.tsx'
import { bookingQuery, canCancelTicket, isHeld, seatPath } from '../features/booking/bookingApi.ts'
import BookingHeader from '../features/booking/BookingHeader.tsx'
import BookingSteps from '../features/booking/BookingSteps.tsx'
import BookingSummary from '../features/booking/BookingSummary.tsx'
import CancelBooking from '../features/booking/CancelBooking.tsx'
import ConfirmFree from '../features/booking/ConfirmFree.tsx'
import CouponField from '../features/booking/CouponField.tsx'
import HoldTimer from '../features/booking/HoldTimer.tsx'
import TicketList from '../features/booking/TicketList.tsx'
import type { Booking } from '../features/booking/types.ts'
import { saleProductsQuery } from '../features/cinema/cinemaApi.ts'
import PayButton from '../features/payment/PayButton.tsx'
import { type PaymentResult, readVnpayResult, vnpayCheckQuery } from '../features/payment/paymentApi.ts'
import RefundFacts from '../features/payment/RefundFacts.tsx'
import ReviewButton from '../features/review/ReviewButton.tsx'
import ShowtimeInfo, { ShowtimeInfoSkeleton } from '../features/showtime/ShowtimeInfo.tsx'
import { schedulePath } from '../features/showtime/schedulePath.ts'
import { showtimeQuery } from '../features/showtime/showtimeApi.ts'
import { useShowtimeDetails } from '../features/showtime/useShowtimeDetails.ts'
import { isNotFound } from '../lib/apiClient.ts'
import { useSecondsLeft } from '../lib/useSecondsLeft.ts'

export default function BookingPage() {
  const { id = '' } = useParams()
  const [searchParams] = useSearchParams()
  const payment = readVnpayResult(searchParams)
  const query = useQuery(bookingQuery(id, payment.paid))
  const booking = query.data
  useQuery({
    ...vnpayCheckQuery(id, Boolean(booking && isHeld(booking))),
    enabled: Boolean(payment.paid && booking && booking.status !== 'CONFIRMED'),
  })
  const { data: showtime } = useQuery({ ...showtimeQuery(booking?.showtimeId ?? ''), enabled: Boolean(booking) })
  const { data: products } = useQuery({
    ...saleProductsQuery(booking?.cinemaId ?? ''),
    enabled: booking?.status === 'PENDING',
  })
  const productsPath = products?.length ? `/bookings/${id}/products` : undefined
  const notFound = isNotFound(query.error)

  return (
    <>
      <title>{booking ? `Đơn ${booking.code} | Cinemo` : 'Đơn đặt vé | Cinemo'}</title>
      <BookingHeader />
      <div className="mx-auto max-w-152 px-4 pt-2 pb-16">
        {booking?.status === 'PENDING' && (
          <div className="mb-4">
            <BookingSteps step={3} links={[showtime && schedulePath(showtime), seatPath(booking), productsPath]} />
          </div>
        )}
        <BackLink to="/bookings">Vé của tôi</BackLink>
        {query.isPending && <ShowtimeInfoSkeleton />}
        {notFound && <h1>Không tìm thấy đơn này</h1>}
        {query.isLoadingError && !notFound && <ErrorMessage query={query} />}
        {booking && <BookingContent booking={booking} payment={payment} />}
      </div>
    </>
  )
}

function BookingContent({ booking, payment }: { booking: Booking; payment: PaymentResult }) {
  const { query, showtime, movie, cinema } = useShowtimeDetails(booking.showtimeId)
  const secondsLeft = useSecondsLeft(Date.parse(booking.expiresAt))
  const pending = booking.status === 'PENDING' && secondsLeft > 0
  const expired = booking.status === 'EXPIRED' || (booking.status === 'PENDING' && secondsLeft === 0)

  const cancelled = booking.status === 'CANCELLED'
  const watched = booking.status === 'CONFIRMED' && movie && showtime && Date.parse(showtime.endsAt) <= Date.now()
  const canRebook = showtime && Date.parse(showtime.startsAt) > Date.now()

  return (
    <article className="rounded bg-card">
      <div className="p-4 sm:p-8">
        {query.isPending && <ShowtimeInfoSkeleton />}
        {showtime && <ShowtimeInfo showtime={showtime} movie={movie} cinema={cinema} />}
        {query.isLoadingError && <p>Không còn thông tin của suất chiếu này</p>}
      </div>
      {booking.status === 'CONFIRMED' && (
        <div className="border-t border-dashed border-input p-4 py-8 sm:p-8">
          <TicketList tickets={booking.tickets} />
        </div>
      )}
      <div className="flex flex-col gap-6 border-t border-dashed border-input p-4 py-6 sm:p-8">
        {pending && !payment.paid && <HoldTimer expiresAt={booking.expiresAt} secondsLeft={secondsLeft} />}
        {(expired || cancelled) && (
          <p className="font-semibold" role="status">
            {expired ? 'Đã hết thời gian giữ ghế' : 'Đơn đã hủy'}
          </p>
        )}
        <BookingSummary booking={booking} />
        {pending && payment.paid && (
          <p className="text-center font-semibold" role="status">
            Đang xác nhận thanh toán…
          </p>
        )}
        {(expired || cancelled) && <RefundFacts bookingId={booking.id} paid={payment.paid} />}
        {pending && !payment.paid && (
          <>
            <CouponField booking={booking} />
            {booking.totalAmount > 0 ? (
              <PayButton bookingId={booking.id} returnError={payment.error} />
            ) : (
              <ConfirmFree bookingId={booking.id} />
            )}
            <div className="grid grid-cols-2 gap-3">
              <CancelBooking booking={booking} />
              <Button asChild variant="outline">
                <Link to={seatPath(booking)} viewTransition>Đổi ghế</Link>
              </Button>
            </div>
          </>
        )}
        {showtime && canCancelTicket(booking, showtime.startsAt) && <CancelBooking booking={booking} />}
        {watched && <ReviewButton movieId={movie.id} />}
        {(expired || cancelled) && canRebook && (
          <Button asChild size="lg">
            <Link to={expired ? seatPath(booking) : `/showtimes/${booking.showtimeId}`}>Chọn lại ghế</Link>
          </Button>
        )}
      </div>
    </article>
  )
}
