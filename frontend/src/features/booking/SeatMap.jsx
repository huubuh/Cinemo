import { useState } from 'react'
import { formatMoney } from '../../lib/format.js'
import Seat, { SEAT_TYPES, seatClass } from './Seat.jsx'

function scrollToCenter(element) {
  if (element) element.scrollLeft = (element.scrollWidth - element.clientWidth) / 2
}

const ARROWS = {
  ArrowLeft: { rows: 0, columns: -1 },
  ArrowRight: { rows: 0, columns: 1 },
  ArrowUp: { rows: -1, columns: 0 },
  ArrowDown: { rows: 1, columns: 0 },
}

function nextSeat(seats, from, { rows, columns }) {
  const distance = (seat) =>
    Math.abs(seat.rowIndex - from.rowIndex) * 100 + Math.abs(seat.columnIndex - from.columnIndex)
  return seats
    .filter((seat) =>
      rows === 0
        ? seat.rowIndex === from.rowIndex && (seat.columnIndex - from.columnIndex) * columns > 0
        : (seat.rowIndex - from.rowIndex) * rows > 0,
    )
    .sort((a, b) => distance(a) - distance(b))[0]
}

export default function SeatMap({ seatMap, seats, selected, onToggle }) {
  const { totalRows, totalColumns } = seatMap
  const [focusedId, setFocusedId] = useState(null)
  const available = seats.filter((seat) => seat.available)
  const tabStop = available.find((seat) => seat.seatId === focusedId) ?? selected[0] ?? available[0]

  function handleKeyDown(event) {
    const direction = ARROWS[event.key]
    if (!direction) return
    event.preventDefault()
    const next = nextSeat(available, tabStop, direction)
    if (next) event.currentTarget.querySelector(`[data-seat="${next.seatId}"]`).focus()
  }

  const rowLabels = new Map(seats.map((seat) => [seat.rowIndex, seat.rowLabel]))
  const prices = new Map(seats.filter((seat) => seat.price !== null).map((seat) => [seat.type, seat.price]))
  const types = Object.keys(SEAT_TYPES).filter((type) => prices.has(type))

  return (
    <div className="@container">
      <div ref={scrollToCenter} className="overflow-x-auto pb-4">
        <div
          className="mx-auto w-max p-1"
          style={{ '--seat': `clamp(32px, calc((100cqw - 64px) / ${totalColumns} - 6px), 40px)` }}
        >
          <div className="sticky left-0 -z-10 mb-4 w-[min(100%,100cqw)] px-4 sm:mb-8">
            <p className="flex h-8 items-center justify-center bg-linear-to-b from-foreground/45 to-foreground/20 text-xs [clip-path:polygon(0_0,100%_0,90%_100%,10%_100%)] sm:h-12">
              Màn hình
            </p>
            <div className="absolute inset-x-4 top-full h-24 max-lg:hidden bg-linear-to-b from-foreground/15 to-transparent [clip-path:polygon(10%_0,90%_0,100%_100%,0_100%)]" />
          </div>
          <div
            className="grid gap-1.5"
            role="group"
            aria-label="Sơ đồ ghế"
            onKeyDown={handleKeyDown}
            onFocus={(event) => setFocusedId(event.target.dataset.seat)}
            style={{
              gridTemplateColumns: `20px repeat(${totalColumns}, var(--seat)) 20px`,
              gridTemplateRows: `repeat(${totalRows}, var(--seat))`,
            }}
          >
            {seats.map((seat) => (
              <Seat
                key={seat.seatId}
                seat={seat}
                selected={selected.includes(seat)}
                tabStop={seat === tabStop}
                onToggle={onToggle}
              />
            ))}
            {[...rowLabels].flatMap(([rowIndex, label]) =>
              ['left-0 justify-self-start', 'right-0 justify-self-end'].map((side) => (
                <span
                  key={`${rowIndex}${side}`}
                  className={`sticky ${side} col-span-full flex w-5 items-center justify-center bg-background text-xs lg:bg-transparent text-muted-foreground`}
                  style={{ gridRow: rowIndex + 1 }}
                  aria-hidden="true"
                >
                  {label}
                </span>
              )),
            )}
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-3 text-sm" style={{ '--seat': '18px' }}>
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3">
          {types.map((type) => (
            <li key={type} className="flex items-center gap-2">
              <span className={seatClass({ type })} />
              {SEAT_TYPES[type].label}
              <span className="tabular-nums text-muted-foreground">{formatMoney(prices.get(type))}</span>
            </li>
          ))}
        </ul>
        <ul className="flex justify-center gap-x-6">
          <li className="flex items-center gap-2">
            <span className={seatClass({ selected: true })} />
            Đang chọn
          </li>
          <li className="flex items-center gap-2">
            <span className={seatClass({ taken: true })} />
            Đã đặt
          </li>
        </ul>
      </div>
    </div>
  )
}
