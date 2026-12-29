import { useQuery } from '@tanstack/react-query'
import { PrinterIcon } from 'lucide-react'
import { Button } from '../../components/ui/button.tsx'
import { formatMoment } from '../../lib/date.ts'
import { BookingFact } from '../booking/BookingFact.tsx'
import BookingSummary from '../booking/BookingSummary.tsx'
import TicketList from '../booking/TicketList.tsx'
import type { Booking } from '../booking/types.ts'
import { cinemaQuery } from '../cinema/cinemaApi.ts'
import ShowtimeSummary from '../showtime/ShowtimeSummary.tsx'
import { PAYMENT_LABELS } from './payment.ts'

export default function OrderReceipt({ order }: { order: Booking }) {
  const hasTickets = order.tickets.length > 0
  return (
    <article className="rounded bg-card">
      {hasTickets && (
        <>
          <div className="p-4 sm:p-8">
            <ShowtimeSummary id={order.showtimeId} />
          </div>
          <div className="border-y border-dashed border-input p-4 py-8 sm:p-8">
            <TicketList tickets={order.tickets} />
          </div>
        </>
      )}
      <div className="flex flex-col gap-3 p-4 py-6 sm:p-8">
        {!hasTickets && <CinemaName id={order.cinemaId} />}
        <dl className="flex flex-col gap-3">
          {order.confirmedAt && <BookingFact label="Bán lúc">{formatMoment(order.confirmedAt)}</BookingFact>}
          {order.staffName && <BookingFact label="Nhân viên">{order.staffName}</BookingFact>}
          {order.paymentMethod && (
            <BookingFact label="Thanh toán">{PAYMENT_LABELS[order.paymentMethod]}</BookingFact>
          )}
        </dl>
        <BookingSummary booking={order} />
      </div>
    </article>
  )
}

export function PrintButton() {
  return (
    <Button type="button" variant="outline" size="lg" onClick={() => window.print()}>
      <PrinterIcon />
      In
    </Button>
  )
}

function CinemaName({ id }: { id: string }) {
  const { data: cinema } = useQuery(cinemaQuery(id))
  return <p className="min-h-7 text-lg font-semibold">{cinema?.name}</p>
}
