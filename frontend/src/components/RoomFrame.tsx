import { cn } from 'cn'
import type { ComponentProps } from 'react'

function scrollToCenter(element: HTMLElement | null) {
  if (element) element.scrollLeft = (element.scrollWidth - element.clientWidth) / 2
}

// left, right: bề rộng cột chữ hàng
interface RoomFrameProps extends ComponentProps<'div'> {
  totalRows: number
  totalColumns: number
  left: string
  right?: string
}

export default function RoomFrame({
  totalRows,
  totalColumns,
  left,
  right = '',
  className,
  children,
  ...props
}: RoomFrameProps) {
  return (
    <div className="@container">
      <div ref={scrollToCenter} className="overflow-x-auto pb-4">
        <div
          className="mx-auto w-max p-1"
          style={{ '--seat': `clamp(32px, calc((100cqw - 64px) / ${totalColumns} - 6px), 40px)` }}
        >
          <div className="sticky left-0 -z-10 mb-4 w-[min(100%,100cqw)] px-4 sm:mb-8">
            <p className="flex h-8 items-center justify-center bg-linear-to-b from-foreground/45 to-foreground/20 text-xs [clip-path:polygon(0_0,100%_0,90%_100%,10%_100%)] sm:h-12">
              Màn hình
            </p>
            <div className="absolute inset-x-4 top-full h-24 max-lg:hidden bg-linear-to-b from-foreground/15 to-transparent [clip-path:polygon(10%_0,90%_0,100%_100%,0_100%)]" />
          </div>
          <div
            className={cn('grid gap-1.5', className)}
            role="group"
            aria-label="Sơ đồ ghế"
            style={{
              gridTemplateColumns: `${left} repeat(${totalColumns}, var(--seat)) ${right}`,
              gridTemplateRows: `repeat(${totalRows}, var(--seat))`,
            }}
            {...props}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
