import { cn } from 'cn'
import { Link } from 'react-router-dom'

const STEPS = ['Lịch chiếu', 'Chọn ghế', 'Bắp nước', 'Thanh toán', 'Vé']

export default function BookingSteps({ step, links = [] }: { step: number; links?: (string | undefined)[] }) {
  return (
    <ol className="flex border-b border-border text-sm whitespace-nowrap" aria-label="Các bước đặt vé">
      {STEPS.map((label, index) => {
        const current = index === step
        const link = links[index]
        const className = cn(
          'flex min-h-11 items-center gap-2 max-sm:justify-center',
          current ? 'font-semibold' : 'text-muted-foreground',
          link && 'text-foreground hover:text-primary',
        )
        const content = (
          <>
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
          </>
        )
        return (
          <li
            key={label}
            className={cn('-mb-px flex-auto border-b-2 border-transparent', current && 'border-primary')}
            aria-current={current ? 'step' : undefined}
          >
            {link ? (
              <Link to={link} viewTransition className={className}>
                {content}
              </Link>
            ) : (
              <span className={className}>{content}</span>
            )}
          </li>
        )
      })}
    </ol>
  )
}
