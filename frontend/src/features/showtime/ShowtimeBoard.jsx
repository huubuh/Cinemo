import { useQuery } from '@tanstack/react-query'
import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import QueryContent from '../../components/QueryContent.jsx'
import TextLink from '../../components/TextLink.jsx'
import { Button } from '../../components/ui/button.jsx'
import { formatLongDate, formatTimeRange, today } from '../../lib/date.js'
import { adminRoomsQuery, ROOM_STATUSES } from '../cinema/cinemaAdminApi.js'
import { allMoviesQuery } from '../movie/movieAdminApi.js'
import { adminShowtimesQuery } from './showtimeAdminApi.js'
import ShowtimeDialog from './ShowtimeDialog.jsx'
import ShowtimeForm from './ShowtimeForm.jsx'
import ShowtimeTimeline from './ShowtimeTimeline.jsx'
import { isPriceApplied, ticketPricesQuery } from './ticketPriceApi.js'
import { useShowtimeDrafts } from './useShowtimeDrafts.js'

export default function ShowtimeBoard({ cinema, date, onToday }) {
  const roomsQuery = useQuery(adminRoomsQuery(cinema.id))
  const moviesQuery = useQuery(allMoviesQuery)
  const showtimesQuery = useQuery(adminShowtimesQuery({ cinemaId: cinema.id, date }))
  const { data: prices } = useQuery(ticketPricesQuery(cinema.id))

  const waiting = [roomsQuery, moviesQuery, showtimesQuery].find((query) => !query.data)
  if (waiting) return <QueryContent query={waiting} />
  if (roomsQuery.data.length === 0) {
    return <TextLink to={`/admin/cinemas/${cinema.id}`}>Rạp chưa có phòng, thêm phòng trước</TextLink>
  }
  return (
    <DaySchedule
      key={cinema.id}
      cinema={cinema}
      date={date}
      rooms={roomsQuery.data}
      movies={moviesQuery.data}
      // Vừa đổi rạp thì còn dữ liệu rạp cũ
      showtimes={showtimesQuery.data.filter(({ cinemaId }) => cinemaId === cinema.id)}
      prices={prices}
      loading={showtimesQuery.isPlaceholderData}
      onToday={onToday}
    />
  )
}

const isShowable = (movie, date) =>
  movie.active && movie.releaseDate <= date && (!movie.endDate || movie.endDate >= date)

const isUsable = (room) => room.totalRows > 0 && (room.status === 'AVAILABLE' || room.status === 'CLEANING')

function roomProblem(room, prices, date) {
  if (room.totalRows === 0) return 'Chưa có sơ đồ ghế'
  if (!isUsable(room)) return ROOM_STATUSES[room.status]
  const priced = prices?.some((price) => price.screenType === room.screenType && isPriceApplied(price, date)) ?? true
  return priced ? null : 'Chưa có giá vé'
}

function DaySchedule({ cinema, date, rooms, movies, showtimes, prices, loading, onToday }) {
  const [adding, setAdding] = useState(false)
  const [selected, setSelected] = useState(null)
  const addButtonRef = useRef(null)
  const canAdd = cinema.active && date >= today()
  const scheduled = showtimes.filter(({ status }) => status === 'SCHEDULED')
  const cancelled = showtimes.filter(({ status }) => status === 'CANCELLED')
  const showable = movies.filter((movie) => isShowable(movie, date))
  const boardRooms = rooms.map((room) => ({
    ...room,
    canAdd: canAdd && isUsable(room),
    problem: roomProblem(room, prices, date),
  }))
  const drafting = useShowtimeDrafts({ date, movies: showable, showtimes: scheduled })
  const movieOf = (id) => movies.find((movie) => movie.id === id)

  function handlePick(roomId, from) {
    drafting.pickSlot(roomId, from)
    setAdding(true)
  }

  function handleClose() {
    drafting.form.reset()
    // Nút ẩn không nhận con trỏ
    flushSync(() => setAdding(false))
    addButtonRef.current.focus()
  }

  return (
    <>
      <div className="mb-4 flex min-h-11 flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <p className="text-xl font-semibold">{formatLongDate(date)}</p>
          {date !== today() && (
            <Button type="button" variant="ghost" size="sm" onClick={onToday}>
              Hôm nay
            </Button>
          )}
        </div>
        {canAdd && (
          <Button
            ref={addButtonRef}
            type="button"
            className={adding ? 'invisible' : undefined}
            onClick={() => setAdding(true)}
          >
            Thêm suất chiếu
          </Button>
        )}
      </div>
      {!cinema.active && (
        <p className="mb-4 text-destructive">Rạp đang ngừng hoạt động nên khách không thấy các suất này</p>
      )}
      <ShowtimeTimeline
        date={date}
        rooms={boardRooms}
        showtimes={scheduled}
        drafts={canAdd ? drafting.drafts : []}
        movieOf={movieOf}
        loading={loading}
        onSelect={setSelected}
        onPick={handlePick}
      />
      {canAdd && adding && (
        <ShowtimeForm
          drafting={drafting}
          movies={showable}
          rooms={boardRooms.filter((room) => room.canAdd)}
          onClose={handleClose}
        />
      )}
      {cancelled.length > 0 && (
        <section className="mt-8 text-muted-foreground">
          <h2 className="mb-2 font-sans text-base font-semibold">Đã hủy</h2>
          <ul className="tabular-nums">
            {cancelled.map((showtime) => (
              <li key={showtime.id}>
                {formatTimeRange(showtime)}, {showtime.roomName}, {movieOf(showtime.movieId)?.title}
              </li>
            ))}
          </ul>
        </section>
      )}
      {selected && (
        <ShowtimeDialog showtime={selected} movie={movieOf(selected.movieId)} onClose={() => setSelected(null)} />
      )}
    </>
  )
}
