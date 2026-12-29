import { cn } from 'cn'
import type { ReactNode } from 'react'

interface AdminPageProps {
  title: string
  area?: string
  back?: ReactNode
  actions?: ReactNode
  className?: string
  children: ReactNode
}

export default function AdminPage({ title, area = 'Quản trị', back, actions, className, children }: AdminPageProps) {
  return (
    <div className={cn('page-container py-8', className)}>
      <title>{`${title} | ${area} Cinemo`}</title>
      {back}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 print:hidden">
        <h1 className="text-[2rem] wrap-anywhere sm:text-[2.5rem]">{title}</h1>
        {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
      </div>
      {children}
    </div>
  )
}
