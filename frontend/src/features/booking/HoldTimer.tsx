import { useEffect } from 'react'
import { toast } from 'sonner'

const WARNING_SECONDS = 120

export default function HoldTimer({ expiresAt, secondsLeft }: { expiresAt: string; secondsLeft: number }) {
  const urgent = secondsLeft <= WARNING_SECONDS
  useEffect(() => {
    if (urgent) toast.warning('Còn chưa đầy 2 phút giữ ghế', { id: `hold-${expiresAt}` })
  }, [urgent, expiresAt])

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const seconds = String(secondsLeft % 60).padStart(2, '0')
  return (
    <div className="flex items-baseline justify-between gap-4">
      <p className="text-muted-foreground">Thời gian giữ ghế</p>
      <p className={`text-2xl font-semibold tabular-nums ${urgent ? 'text-destructive' : 'text-primary'}`} role="timer">
        {minutes}:{seconds}
      </p>
    </div>
  )
}
