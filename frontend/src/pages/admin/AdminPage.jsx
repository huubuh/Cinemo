import { cn } from 'cn'

export default function AdminPage({ title, back, actions, className, children }) {
  return (
    <div className={cn('page-container py-8', className)}>
      <title>{`${title} | Quản trị Cinemo`}</title>
      {back}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-[2rem] wrap-anywhere sm:text-[2.5rem]">{title}</h1>
        {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
      </div>
      {children}
    </div>
  )
}
