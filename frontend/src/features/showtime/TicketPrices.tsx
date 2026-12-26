import { useQuery } from '@tanstack/react-query'
import { Trash2Icon } from 'lucide-react'
import { useState } from 'react'
import ConfirmButton from '../../components/ConfirmButton.tsx'
import QueryContent from '../../components/QueryContent.tsx'
import { Button } from '../../components/ui/button.tsx'
import { Dialog } from '../../components/ui/dialog.tsx'
import { Table, TableActionsCell, TableActionsHead, TableBody, TableCell, TableHead, TableHeader, TableRow, TableRowAction } from '../../components/ui/table.tsx'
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
        {(prices) => (
          <Table>
            <TableHeader>
              <TableHead>Màn hình</TableHead>
              <TableHead>Loại ghế</TableHead>
              <TableHead>Áp dụng</TableHead>
              <TableHead>Thứ</TableHead>
              <TableHead className="text-right">Giá</TableHead>
              <TableActionsHead />
            </TableHeader>
            <TableBody>
              {sortPrices(prices).map((price) => (
                <TableRow key={price.id}>
                  <TableCell>
                    <TableRowAction aria-label={priceName(price)} onClick={() => setEditing(price)}>
                      {SCREEN_TYPES[price.screenType]}
                    </TableRowAction>
                  </TableCell>
                  <TableCell>{SEAT_TYPES[price.seatType].label}</TableCell>
                  <TableCell className="text-muted-foreground tabular-nums">
                    {formatDateRange(price.validFrom, price.validTo)}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{price.dayOfWeek ? WEEKDAYS[price.dayOfWeek] : 'Mọi ngày'}</TableCell>
                  <TableCell className="font-semibold whitespace-nowrap tabular-nums lg:text-right">
                    {formatMoney(price.price)}
                  </TableCell>
                  <TableActionsCell>
                    <ConfirmButton
                      icon={Trash2Icon}
                      title={`Xóa ${priceName(price)}?`}
                      label="Xóa"
                      action={() => deleteTicketPrice(price)}
                    />
                  </TableActionsCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </QueryContent>
      {editing && (
        <Dialog title={editing.id ? 'Sửa giá vé' : 'Thêm giá vé'} onClose={() => setEditing(null)}>
          <TicketPriceForm price={editing} onSaved={() => setEditing(null)} />
        </Dialog>
      )}
    </section>
  )
}

const priceName = ({ price, seatType, screenType }: TicketPrice) =>
  `giá ${formatMoney(price)} của ${SEAT_TYPES[seatType].label.toLowerCase()} ${SCREEN_TYPES[screenType]}`

const SCREEN_ORDER = Object.keys(SCREEN_TYPES)
const SEAT_ORDER = Object.keys(SEAT_TYPES)

const sortPrices = (prices: TicketPrice[]) =>
  prices.toSorted(
    (a, b) =>
      SCREEN_ORDER.indexOf(a.screenType) - SCREEN_ORDER.indexOf(b.screenType) ||
      SEAT_ORDER.indexOf(a.seatType) - SEAT_ORDER.indexOf(b.seatType),
  )
