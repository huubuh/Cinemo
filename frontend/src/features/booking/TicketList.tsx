import { QRCodeSVG } from 'qrcode.react'
import type { Ticket } from './types.ts'

export default function TicketList({ tickets }: { tickets: Ticket[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2">
      {tickets.map((ticket) => (
        <li key={ticket.code} className="mx-auto w-full max-w-62 text-center sm:only:col-span-2">
          <QRCodeSVG
            value={ticket.qrToken}
            size={248}
            marginSize={3}
            className={`h-auto w-full rounded ${ticket.status === 'USED' ? 'opacity-40' : ''}`}
            title={`Mã QR ghế ${ticket.seatLabel}`}
          />
          <p className="mt-3 text-2xl font-semibold">Ghế {ticket.seatLabel}</p>
          <p className="text-sm wrap-anywhere tabular-nums text-muted-foreground">{ticket.code}</p>
          {ticket.status === 'USED' && <p className="mt-1 text-sm">Đã sử dụng</p>}
        </li>
      ))}
    </ul>
  )
}
