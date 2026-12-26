import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import ConfirmButton from '../../components/ConfirmButton.tsx'
import QueryContent from '../../components/QueryContent.tsx'
import { Button } from '../../components/ui/button.tsx'
import { Dialog } from '../../components/ui/dialog.tsx'
import { formatDateRange } from '../../lib/date.ts'
import { formatMoney } from '../../lib/format.ts'
import { SCREEN_TYPES, SEAT_TYPES } from '../cinema/roomTypes.ts'
import TicketPriceForm from './TicketPriceForm.tsx'
import { deleteTicketPrice, ticketPricesQuery, WEEKDAYS } from './ticketPriceApi.ts'
import type { TicketPrice } from './types.ts'

type EditingPrice = Partial<TicketPrice> & Pick<TicketPrice, 'cinemaId'>

export default function TicketPrices({ cinemaId }: { cinemaId: string }) {
  const [editing, setEditing] = useState<EditingPrice | null>(null)
  const query = useQuery(ticketPricesQuery(cinemaId))

  return (
    <section>
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="font-sans text-xl font-semibold">Giá vé</h2>
        <Button type="button" variant="outline" size="sm" onClick={() => setEditing({ cinemaId })}>
          Thêm giá vé
        </Button>
      </div>
      <QueryContent query={query} emptyText="Chưa có giá vé nên khách chưa đặt được ghế">
        {(prices) =>
          Object.entries(SCREEN_TYPES).map(([screenType, label]) => (
            <PriceGroup
              key={screenType}
              label={label}
              prices={prices.filter((price) => price.screenType === screenType)}
              onEdit={setEditing}
            />
          ))
        }
      </QueryContent>
      {editing && (
        <Dialog title={editing.id ? 'Sửa giá vé' : 'Thêm giá vé'} onClose={() => setEditing(null)}>
          <TicketPriceForm price={editing} onSaved={() => setEditing(null)} />
        </Dialog>
      )}
    </section>
  )
}

interface PriceGroupProps {
  label: string
  prices: TicketPrice[]
  onEdit: (price: TicketPrice) => void
}

function PriceGroup({ label, prices, onEdit }: PriceGroupProps) {
  if (prices.length === 0) return null
  const sorted = Object.keys(SEAT_TYPES).flatMap((type) => prices.filter((price) => price.seatType === type))
  return (
    <div className="grid border-t border-border py-2 lg:grid-cols-[72px_minmax(0,1fr)]">
      <h3 className="flex h-13 items-center font-semibold">{label}</h3>
      <ul>
        {sorted.map((price) => (
          <li key={price.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 py-1">
            <div className="items-center gap-x-4 sm:grid sm:grid-cols-[120px_minmax(0,1fr)_120px]">
              <p>{SEAT_TYPES[price.seatType].label}</p>
              <p className="text-sm text-muted-foreground tabular-nums sm:order-last sm:col-span-full lg:order-none lg:col-span-1">
                {formatDateRange(price.validFrom, price.validTo)}, {price.dayOfWeek ? WEEKDAYS[price.dayOfWeek] : 'mọi ngày'}
              </p>
              <p className="font-semibold tabular-nums sm:text-right">{formatMoney(price.price)}</p>
            </div>
            <div className="flex">
              <Button type="button" variant="ghost" size="sm" onClick={() => onEdit(price)}>
                Sửa
              </Button>
              <ConfirmButton
                size="sm"
                title={`Xóa giá ${formatMoney(price.price)} của ${SEAT_TYPES[price.seatType].label.toLowerCase()} ${label}?`}
                label="Xóa"
                pendingLabel="Đang xóa…"
                action={() => deleteTicketPrice(price)}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
