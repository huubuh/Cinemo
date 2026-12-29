import { useMutation } from '@tanstack/react-query'
import { CircleCheckIcon, CircleXIcon } from 'lucide-react'
import { checkIn } from '../../features/counter/counterApi.ts'
import ScanPanel from '../../features/counter/ScanPanel.tsx'
import type { CheckIn } from '../../features/counter/types.ts'
import AgeBadge from '../../features/movie/AgeBadge.tsx'
import { formatInstantDate, formatTimeRange } from '../../lib/date.ts'
import StaffPage from './StaffPage.tsx'

export default function CheckInPage() {
  const { mutate, data, error, isPending } = useMutation({ mutationFn: checkIn })
  return (
    <StaffPage title="Soát vé">
      <ScanPanel label="Nhập mã vé" submitLabel="Soát vé" pending={isPending} onScan={mutate}>
        {data && <ValidTicket ticket={data} />}
        {error && (
          <div className="flex items-center gap-4 rounded bg-destructive/15 p-6 text-destructive">
            <CircleXIcon className="size-10 shrink-0" />
            <p className="text-xl font-semibold">{error.message}</p>
          </div>
        )}
      </ScanPanel>
    </StaffPage>
  )
}

function ValidTicket({ ticket }: { ticket: CheckIn }) {
  return (
    <div className="overflow-hidden rounded bg-card">
      <div className="flex items-center gap-4 bg-success/15 p-6 text-success">
        <CircleCheckIcon className="size-10 shrink-0" />
        <p className="text-xl font-semibold">Vé hợp lệ</p>
      </div>
      <div className="flex flex-col items-start gap-2 p-6">
        <p className="text-2xl font-semibold">
          {ticket.roomName}, ghế {ticket.seatLabel}
        </p>
        <p className="font-semibold wrap-anywhere">{ticket.movieTitle}</p>
        <p className="tabular-nums">
          {formatTimeRange(ticket)}, {formatInstantDate(ticket.startsAt)}
        </p>
        <AgeBadge rating={ticket.ageRating} showDescription />
        <p className="text-sm tabular-nums text-muted-foreground">{ticket.code}</p>
      </div>
    </div>
  )
}
