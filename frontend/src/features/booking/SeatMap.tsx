import { useState } from 'react'
import RoomFrame from '../../components/RoomFrame.tsx'
import { formatMoney } from '../../lib/format.ts'
import { moveFocus } from '../../lib/gridArrows.ts'
import { SEAT_TYPES, seatClass } from '../cinema/roomTypes.ts'
import type { SeatType } from '../cinema/types.ts'
import Seat from './Seat.tsx'
import type { BookableSeat, ShowtimeSeatMap } from './types.ts'

interface SeatMapProps {
  seatMap: ShowtimeSeatMap
  seats: BookableSeat[]
  selected: BookableSeat[]
  onToggle: (seat: BookableSeat) => void
}

export default function SeatMap({ seatMap, seats, selected, onToggle }: SeatMapProps) {
  const { totalRows, totalColumns } = seatMap
  const [focusedId, setFocusedId] = useState<string>()
  const available = seats.filter((seat) => seat.available)
  const tabStop = available.find((seat) => seat.seatId === focusedId) ?? selected[0] ?? available[0]
  const rowLabels = new Map(seats.map((seat) => [seat.rowIndex, seat.rowLabel]))
  const prices = new Map<SeatType, number>()
  for (const { type, price } of seats) if (price !== null) prices.set(type, price)
  const types = (Object.keys(SEAT_TYPES) as SeatType[]).filter((type) => prices.has(type))

  return (
    <>
      <RoomFrame
        totalRows={totalRows}
        totalColumns={totalColumns}
        left="20px"
        right="20px"
        onKeyDown={(event) => tabStop && moveFocus(event, available, tabStop, 'seatId')}
        onFocus={(event) => setFocusedId(event.target.dataset.cell)}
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
      </RoomFrame>
      <div className="mt-4 flex flex-col gap-3 text-sm" style={{ '--seat': '18px' }}>
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3">
          {types.map((type) => (
            <li key={type} className="flex items-center gap-2">
              <span className={seatClass({ type })} />
              {SEAT_TYPES[type].label}
              <span className="tabular-nums text-muted-foreground">{formatMoney(prices.get(type) ?? 0)}</span>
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
    </>
  )
}
