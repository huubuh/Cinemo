import { NOW_SHOWING, UPCOMING } from './movieApi.js'

const TABS = [
  { status: NOW_SHOWING, label: 'Đang chiếu' },
  { status: UPCOMING, label: 'Sắp chiếu' },
]

export default function StatusTabs({ status, onChange }) {
  return (
    <div className="flex flex-wrap gap-x-6 sm:gap-x-10" role="group" aria-label="Trạng thái chiếu">
      {TABS.map((tab) => (
        <button
          key={tab.status}
          type="button"
          className="min-h-12 font-display text-[2rem] leading-tight font-bold text-input decoration-primary decoration-4 underline-offset-10 transition-colors hover:text-muted-foreground aria-pressed:text-foreground aria-pressed:underline sm:text-[4rem] lg:text-[6rem]"
          aria-pressed={tab.status === status}
          onClick={() => onChange(tab.status)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
