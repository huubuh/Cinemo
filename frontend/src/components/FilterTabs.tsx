import * as m from 'motion/react-m'
import { useId } from 'react'

interface FilterTabsProps {
  label: string
  tabs: [value: string, text: string][]
  value: string
  onChange: (value: string) => void
}

export default function FilterTabs({ label, tabs, value, onChange }: FilterTabsProps) {
  const highlightId = useId()
  return (
    <m.div
      layoutScroll
      className="flex max-w-full overflow-x-auto [scrollbar-width:none] rounded-md border border-border bg-card"
      role="group"
      aria-label={label}
    >
      {tabs.map(([tab, text]) => (
        <button
          key={tab}
          type="button"
          className="relative isolate min-h-11 grow rounded-md px-4 whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground focus-visible:-outline-offset-2 aria-pressed:font-semibold aria-pressed:text-primary"
          aria-pressed={tab === value}
          onClick={() => onChange(tab)}
        >
          {tab === value && (
            <m.span
              layoutId={highlightId}
              layoutDependency={value}
              className="absolute inset-0 -z-10 rounded-md bg-muted"
            />
          )}
          {text}
        </button>
      ))}
    </m.div>
  )
}
