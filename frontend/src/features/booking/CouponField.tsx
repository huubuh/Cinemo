import { useMutation } from '@tanstack/react-query'
import { type SubmitEvent, useState } from 'react'
import Field from '../../components/Field.tsx'
import { Button } from '../../components/ui/button.tsx'
import { Input } from '../../components/ui/input.tsx'
import { saveBookingCoupon } from './bookingApi.ts'
import type { Booking } from './types.ts'

export default function CouponField({ booking }: { booking: Booking }) {
  const [code, setCode] = useState('')
  const save = useMutation({
    mutationFn: (next: string) => saveBookingCoupon(booking.id, next),
    onSuccess: () => setCode(''),
  })
  const applied = booking.couponCode

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault()
    save.mutate(applied ? '' : code)
  }

  return (
    <form onSubmit={handleSubmit}>
      <Field label="Mã giảm giá" error={save.error ?? undefined}>
        {(control) => (
          <div className="flex gap-3">
            <Input
              {...control}
              value={applied ?? code}
              readOnly={Boolean(applied)}
              maxLength={50}
              autoComplete="off"
              className="uppercase"
              onChange={(event) => setCode(event.target.value)}
            />
            <Button
              type="submit"
              variant="outline"
              size="lg"
              className="min-w-28"
              disabled={save.isPending || (!applied && !code.trim())}
            >
              {applied ? 'Gỡ mã' : 'Áp dụng'}
            </Button>
          </div>
        )}
      </Field>
    </form>
  )
}
