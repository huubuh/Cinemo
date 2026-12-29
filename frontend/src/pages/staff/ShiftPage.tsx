import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import QueryContent from '../../components/QueryContent.tsx'
import { Button } from '../../components/ui/button.tsx'
import { Dialog } from '../../components/ui/dialog.tsx'
import { BookingFact } from '../../features/booking/BookingFact.tsx'
import CloseShiftForm from '../../features/counter/CloseShiftForm.tsx'
import { shiftQuery } from '../../features/counter/counterApi.ts'
import OpenShiftForm from '../../features/counter/OpenShiftForm.tsx'
import ShiftFacts from '../../features/counter/ShiftFacts.tsx'
import ShiftSales from '../../features/counter/ShiftSales.tsx'
import type { Shift } from '../../features/counter/types.ts'
import { formatMoment } from '../../lib/date.ts'
import { formatMoney } from '../../lib/format.ts'
import StaffPage from './StaffPage.tsx'

export default function ShiftPage() {
  const query = useQuery(shiftQuery)
  const [closing, setClosing] = useState(false)
  const [closed, setClosed] = useState<Shift | null>(null)

  function handleClosed(shift: Shift) {
    setClosed(shift)
    setClosing(false)
  }

  return (
    <StaffPage title="Ca làm" className="max-w-152">
      <QueryContent query={query}>
        {(shift) => (
          <div className="flex flex-col gap-8">
            {shift ? (
              <>
                <dl className="flex flex-col gap-3 rounded bg-card p-6">
                  <BookingFact label="Mở ca lúc">{formatMoment(shift.startsAt)}</BookingFact>
                  <BookingFact label="Tiền đầu ca">{formatMoney(shift.openingCash)}</BookingFact>
                </dl>
                <Button type="button" size="lg" onClick={() => setClosing(true)}>
                  Đóng ca
                </Button>
                <ShiftSales shiftId={shift.id} />
              </>
            ) : (
              <>
                {closed && (
                  <div className="rounded bg-card p-6">
                    <ShiftFacts shift={closed} />
                  </div>
                )}
                <OpenShiftForm />
              </>
            )}
          </div>
        )}
      </QueryContent>
      {closing && (
        <Dialog title="Đóng ca" onClose={() => setClosing(false)}>
          <CloseShiftForm onClosed={handleClosed} />
        </Dialog>
      )}
    </StaffPage>
  )
}
