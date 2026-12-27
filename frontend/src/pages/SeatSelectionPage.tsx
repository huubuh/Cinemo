import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import BackLink from '../components/BackLink.tsx'
import ErrorMessage from '../components/ErrorMessage.tsx'
import { Button } from '../components/ui/button.tsx'
import { createBooking, seatMapQuery } from '../features/booking/bookingApi.ts'
import { notifyLostCoupon } from '../features/booking/notifyLostCoupon.ts'
import BookingBanner from '../features/booking/BookingBanner.tsx'
import BookingHeader from '../features/booking/BookingHeader.tsx'
import BookingSteps from '../features/booking/BookingSteps.tsx'
import SeatCart from '../features/booking/SeatCart.tsx'
import SeatMap from '../features/booking/SeatMap.tsx'
import type { BookableSeat } from '../features/booking/types.ts'
import { seatLabels, useSeatSelection } from '../features/booking/useSeatSelection.ts'
import MoviePoster from '../features/movie/MoviePoster.tsx'
import { POSTER_TRANSITION } from '../features/movie/usePosterTransition.ts'
import { schedulePath } from '../features/showtime/schedulePath.ts'
import ShowtimeFacts from '../features/showtime/ShowtimeFacts.tsx'
import ShowtimeInfo, { ShowtimeInfoSkeleton } from '../features/showtime/ShowtimeInfo.tsx'
import { useShowtimeDetails } from '../features/showtime/useShowtimeDetails.ts'
import { isNotFound } from '../lib/apiClient.ts'
import { useSession } from '../lib/session.ts'

function closedReason(started: boolean, seats: BookableSeat[]) {
  if (started) return 'Suất chiếu này đã bắt đầu'
  if (seats.length === 0 || seats.some((seat) => seat.available)) return null
  return seats.every((seat) => seat.price === null) ? 'Suất này chưa mở bán' : 'Suất này đã hết ghế'
}

export default function SeatSelectionPage() {
  const { id = '' } = useParams()
  const { pathname, search } = useLocation()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { query, showtime, movie, cinema } = useShowtimeDetails(id)
  const seatMap = useQuery({ ...seatMapQuery(id), enabled: Boolean(showtime) })
  const { seats, selected, lost, heldBooking, toggle } = useSeatSelection(id, seatMap.data)

  const hold = useMutation({
    mutationFn: createBooking,
    onSuccess: (booking) => {
      notifyLostCoupon(heldBooking, booking)
      navigate(`/bookings/${booking.id}/products`, { viewTransition: true })
    },
    onError: () => queryClient.invalidateQueries(seatMapQuery(id)),
  })

  function handleHold() {
    if (useSession.getState().session) hold.mutate({ showtimeId: id, seatIds: selected.map((seat) => seat.seatId) })
    else navigate('/login', { state: { from: pathname + search, purpose: `Để đặt ghế ${seatLabels(selected)}` } })
  }

  const notFound = isNotFound(query.error)
  const failed = [query, seatMap].find((other) => other.isLoadingError)
  const started = showtime !== undefined && Date.parse(showtime.startsAt) <= Date.now()
  const unavailable = closedReason(started, seats)
  const error = lost.length > 0 ? `Ghế ${seatLabels(lost)} không còn trống` : hold.error?.message

  return (
    <div className="relative isolate min-h-dvh overflow-clip">
      <BookingBanner url={movie?.posterUrl} />
      <title>{movie ? `Chọn ghế: ${movie.title} | Cinemo` : 'Chọn ghế | Cinemo'}</title>
      <BookingHeader />
      <div className="page-container lg:pb-8">
        {notFound && (
          <>
            <BackLink to="/movies">Tất cả phim</BackLink>
            <h1>Không tìm thấy suất chiếu này</h1>
          </>
        )}
        {failed && !notFound && <ErrorMessage query={failed} />}
        {!failed && (
          <div className="grid gap-y-4 sm:gap-y-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:grid-rows-[auto_auto_1fr] lg:gap-x-16">
            <h1 className="hidden h-58 items-end pb-8 text-[3.5rem] lg:col-start-2 lg:flex">
              <span className="line-clamp-2 leading-[1.2] text-balance">{movie?.title}</span>
            </h1>
            <div className="min-w-0 lg:col-start-2">
              <BookingSteps step={1} links={[showtime && schedulePath(showtime)]} />
            </div>
            <div className="lg:hidden">
              {showtime ? (
                <ShowtimeInfo showtime={showtime} movie={movie} cinema={cinema} compact />
              ) : (
                <ShowtimeInfoSkeleton compact />
              )}
            </div>
            <div className="flex min-w-0 flex-col gap-8 lg:col-start-2 xl:flex-row-reverse">
              {showtime && (
                <div className="hidden shrink-0 lg:block xl:w-40">
                  <ShowtimeFacts showtime={showtime} movie={movie} cinema={cinema} />
                </div>
              )}
              <div className="min-w-0 flex-1">
                {showtime && unavailable ? (
                  <div className="flex flex-col items-start gap-6" role="alert">
                    <p className="text-xl">{unavailable}</p>
                    <Button asChild>
                      <Link to={schedulePath(showtime)}>Xem suất khác</Link>
                    </Button>
                  </div>
                ) : seatMap.data ? (
                  <SeatMap seatMap={seatMap.data} seats={seats} selected={selected} onToggle={toggle} />
                ) : (
                  <div className="h-120 rounded bg-muted" role="status" aria-label="Đang tải sơ đồ ghế" />
                )}
              </div>
            </div>
            <div className="contents lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:block lg:pt-4">
              <div className="hidden shadow-2xl lg:block">
                <MoviePoster
                  title={movie?.title ?? ''}
                  url={movie?.posterUrl}
                  loading="eager"
                  style={POSTER_TRANSITION}
                />
              </div>
              {seatMap.data && !unavailable && (
                <SeatCart
                  selected={selected}
                  heldBooking={heldBooking}
                  error={error}
                  pending={hold.isPending}
                  onRemove={toggle}
                  onHold={handleHold}
                />
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
