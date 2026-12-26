import { useState } from 'react'
import RoomFrame from '../../components/RoomFrame.tsx'
import { formatMoney } from '../../lib/format.ts'
import { moveFocus } from '../../lib/gridArrows.ts'
import { SEAT_TYPES, seatClass } from '../cinema/roomTypes.ts'
import Seat from './Seat.tsx'

export default function SeatMap({ seatMap, seats, selected, onToggle }) {
  const { totalRows, totalColumns } = seatMap
  const [focusedId, setFocusedId] = useState(null)
  const available = seats.filter((seat) => seat.available)
  const tabStop = available.find((seat) => seat.seatId === focusedId) ?? selected[0] ?? available[0]
  const rowLabels = new Map(seats.map((seat) => [seat.rowIndex, seat.rowLabel]))
  const prices = new Map(seats.filter((seat) => seat.price !== null).map((seat) => [seat.type, seat.price]))
  const types = Object.keys(SEAT_TYPES).filter((type) => prices.has(type))

  return (
    <>
      <RoomFrame
        totalRows={totalRows}
        totalColumns={totalColumns}
        left="20px"
        right="20px"
        onKeyDown={(event) => moveFocus(event, available, tabStop, 'seatId')}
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
    </>
  )
}
