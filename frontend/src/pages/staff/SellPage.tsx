import { useMutation, useQuery } from '@tanstack/react-query'
import { ArrowLeftIcon } from 'lucide-react'
import { useState } from 'react'
import FilterTabs from '../../components/FilterTabs.tsx'
import FormError from '../../components/FormError.tsx'
import QueryContent from '../../components/QueryContent.tsx'
import { Button } from '../../components/ui/button.tsx'
import { BookingFact } from '../../features/booking/BookingFact.tsx'
import { seatMapQuery } from '../../features/booking/bookingApi.ts'
import ProductList from '../../features/booking/ProductList.tsx'
import SeatMap from '../../features/booking/SeatMap.tsx'
import type { Booking, CounterPayment } from '../../features/booking/types.ts'
import { useProductPicks } from '../../features/booking/useProductPicks.ts'
import { seatLabels, useSeatPicks } from '../../features/booking/useSeatSelection.ts'
import { saleProductsQuery } from '../../features/cinema/cinemaApi.ts'
import CashReceived from '../../features/counter/CashReceived.tsx'
import { sellAtCounter, shiftQuery } from '../../features/counter/counterApi.ts'
import OpenShiftForm from '../../features/counter/OpenShiftForm.tsx'
import { PAYMENT_LABELS } from '../../features/counter/payment.ts'
import SaleResult from '../../features/counter/SaleResult.tsx'
import ShowtimePicker from '../../features/counter/ShowtimePicker.tsx'
import ShowtimeSummary from '../../features/showtime/ShowtimeSummary.tsx'
import { formatMoney } from '../../lib/format.ts'
import { useListParams } from '../../lib/useListParams.ts'
import StaffPage from './StaffPage.tsx'

const TABS: [value: string, text: string][] = [['', 'Vé'], ['products', 'Bắp nước']]
const PAYMENTS = Object.entries(PAYMENT_LABELS)

export default function SellPage() {
  const query = useQuery(shiftQuery)
  return (
    <StaffPage title="Bán hàng">
      <QueryContent query={query}>
        {(shift) => (shift ? <Counter cinemaId={shift.cinemaId} /> : <OpenShiftForm />)}
      </QueryContent>
    </StaffPage>
  )
}

function Counter({ cinemaId }: { cinemaId: string }) {
  const [sale, setSale] = useState<Booking | null>(null)
  if (sale) return <SaleResult sale={sale} onNext={() => setSale(null)} />
  return <NewSale cinemaId={cinemaId} onSold={setSale} />
}

function NewSale({ cinemaId, onSold }: { cinemaId: string; onSold: (sale: Booking) => void }) {
  const { searchParams, updateParams } = useListParams()
  const showtimeId = searchParams.get('showtime') ?? ''
  const [tab, setTab] = useState('')
  const [payment, setPayment] = useState<CounterPayment>('CASH')
  const [received, setReceived] = useState('')
  const products = useQuery(saleProductsQuery(cinemaId))
  const seatMap = useQuery({ ...seatMapQuery(showtimeId), enabled: Boolean(showtimeId) })
  const { seats, selected, lost, toggle } = useSeatPicks(seatMap.data)
  const { items, chosen, total: productTotal, picked, pick } = useProductPicks(products.data ?? [])

  const pickShowtime = (id = '') => updateParams({ seats: '', showtime: id })

  const sell = useMutation({
    mutationFn: sellAtCounter,
    onSuccess: (sale) => {
      pickShowtime()
      onSold(sale)
    },
  })

  const seatTotal = selected.reduce((sum, seat) => sum + (seat.price ?? 0), 0)
  const total = seatTotal + productTotal
  const empty = selected.length + chosen.length === 0
  const change = Number(received) - total
  const cash = payment === 'CASH'
  const short = cash && received !== '' && change < 0
  const error = lost.length > 0 ? `Ghế ${seatLabels(lost)} không còn trống` : sell.error?.message

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="flex min-w-0 flex-col items-start gap-6">
        <FilterTabs label="Hàng bán" tabs={TABS} value={tab} onChange={setTab} />
        <div className="w-full">
          {tab ? (
            <QueryContent query={products} emptyText="Rạp chưa bán bắp nước">
              {() => <ProductList items={items} pick={pick} />}
            </QueryContent>
          ) : showtimeId ? (
            <div className="flex flex-col gap-6">
              <Button type="button" variant="ghost" size="sm" className="-ml-4 self-start" onClick={() => pickShowtime()}>
                <ArrowLeftIcon />
                Suất chiếu
              </Button>
              <ShowtimeSummary id={showtimeId} compact />
              <QueryContent query={seatMap}>
                {(map) => <SeatMap seatMap={map} seats={seats} selected={selected} onToggle={toggle} />}
              </QueryContent>
            </div>
          ) : (
            <ShowtimePicker cinemaId={cinemaId} onPick={pickShowtime} />
          )}
        </div>
      </div>
      <aside className="sticky bottom-0 -mx-4 flex flex-col gap-4 border-t border-border bg-card p-4 sm:-mx-10 sm:px-10 lg:top-8 lg:bottom-auto lg:mx-0 lg:rounded lg:border-0 lg:p-6">
        {!empty && (
          <dl className="flex max-h-32 flex-col gap-3 overflow-y-auto lg:max-h-none">
            {selected.length > 0 && <BookingFact label={`Ghế ${seatLabels(selected)}`}>{formatMoney(seatTotal)}</BookingFact>}
            {chosen.map(({ product, quantity }) => (
              <BookingFact key={product.id} label={`${quantity} × ${product.name}`}>
                {formatMoney(product.price * quantity)}
              </BookingFact>
            ))}
          </dl>
        )}
        <div className="flex items-baseline justify-between gap-4" aria-live="polite">
          <p>{empty ? 'Chưa chọn món nào' : 'Tổng tiền'}</p>
          {!empty && <p className="text-2xl font-semibold tabular-nums">{formatMoney(total)}</p>}
        </div>
        {!empty && (
          <>
            <FilterTabs
              label="Cách thanh toán"
              tabs={PAYMENTS}
              value={payment}
              onChange={(next) => setPayment(next as CounterPayment)}
            />
            {cash && <CashReceived value={received} change={change} onChange={setReceived} />}
          </>
        )}
        <FormError message={error} />
        <Button
          type="button"
          size="lg"
          disabled={empty || short || sell.isPending}
          onClick={() =>
            sell.mutate({
              showtimeId: selected.length > 0 ? showtimeId : undefined,
              seatIds: selected.map((seat) => seat.seatId),
              products: picked,
              paymentMethod: payment,
            })
          }
        >
          {sell.isPending ? 'Đang lưu…' : cash ? 'Đã thu tiền mặt' : 'Hiện mã QR'}
        </Button>
      </aside>
    </div>
  )
}
