import { cn } from 'cn'
import { Link } from 'react-router-dom'

const STEPS = ['Lịch chiếu', 'Chọn ghế', 'Thanh toán', 'Vé']

export default function BookingSteps({ step, links = [] }) {
  return (
    <ol className="flex border-b border-border text-sm whitespace-nowrap" aria-label="Các bước đặt vé">
      {STEPS.map((label, index) => {
        const current = index === step
        const Step = links[index] ? Link : 'span'
        return (
          <li
            key={label}
            className={cn('-mb-px flex-1 border-b-2 border-transparent', current && 'border-primary')}
            aria-current={current ? 'step' : undefined}
          >
            <Step
              {...(links[index] && { to: links[index], viewTransition: true })}
              className={cn(
                'flex min-h-11 items-center gap-3 max-sm:justify-center',
                current ? 'font-semibold' : 'text-muted-foreground',
                links[index] && 'text-foreground hover:text-primary',
              )}
            >
              <span
                className={cn(
                  'flex size-6 items-center justify-center rounded bg-secondary text-xs font-semibold tabular-nums max-sm:hidden',
                  current && 'bg-primary text-primary-foreground',
                )}
                aria-hidden="true"
              >
                {index + 1}
              </span>
              {label}
            </Step>
          </li>
        )
      })}
    </ol>
  )
}
