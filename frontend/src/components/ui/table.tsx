import { cn } from 'cn'
import { Slot } from 'radix-ui'
import type { ComponentProps, ReactNode } from 'react'

// Dưới 1024px xếp dọc
function Table({ className, ...props }: ComponentProps<'table'>) {
  return (
    <div data-slot="table-container" className="overflow-hidden rounded-lg border border-border bg-card">
      <table className={cn('w-full text-left max-lg:block', className)} {...props} />
    </div>
  )
}

function TableHeader({ children }: { children: ReactNode }) {
  return (
    <thead className="bg-muted text-sm text-muted-foreground max-lg:sr-only">
      <tr>{children}</tr>
    </thead>
  )
}

function TableBody({ className, ...props }: ComponentProps<'tbody'>) {
  return <tbody className={cn('max-lg:block', className)} {...props} />
}

function TableRow({ className, ...props }: ComponentProps<'tr'>) {
  return (
    <tr
      className={cn(
        'relative border-border transition-colors not-first:border-t max-lg:grid max-lg:justify-items-start max-lg:gap-1 max-lg:p-4 hover:bg-foreground/5',
        className,
      )}
      {...props}
    />
  )
}

function TableHead({ className, ...props }: ComponentProps<'th'>) {
  return <th scope="col" className={cn('px-4 py-3 font-semibold whitespace-nowrap', className)} {...props} />
}

function TableActionsHead() {
  return (
    <TableHead className="w-px">
      <span className="sr-only">Thao tác</span>
    </TableHead>
  )
}

function TableCell({ className, ...props }: ComponentProps<'td'>) {
  return <td className={cn('max-lg:empty:hidden lg:px-4 lg:py-3', className)} {...props} />
}

// Bấm được cả dòng
function TableRowAction({ asChild = false, ...props }: ComponentProps<'button'> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'button'
  return (
    <Comp
      type={asChild ? undefined : 'button'}
      className="text-left font-semibold after:absolute after:inset-0 hover:text-primary"
      {...props}
    />
  )
}

// Bù đệm nút icon
function TableActionsCell({ children }: { children: ReactNode }) {
  return (
    <TableCell className="whitespace-nowrap max-lg:-ml-3 lg:text-right">
      <div className="relative inline-flex">{children}</div>
    </TableCell>
  )
}

export { Table, TableActionsCell, TableActionsHead, TableBody, TableCell, TableHead, TableHeader, TableRow, TableRowAction }
