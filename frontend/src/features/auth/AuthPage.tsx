import type { ReactNode } from 'react'

interface AuthPageProps {
  title: string
  description?: ReactNode
  children: ReactNode
}

export default function AuthPage({ title, description, children }: AuthPageProps) {
  return (
    <div className="flex min-h-[calc(100dvh-var(--header-height))] items-center justify-center py-10 sm:px-4">
      <title>{`${title} | Cinemo`}</title>
      <div className="w-full max-w-108 px-4 sm:rounded sm:bg-card sm:p-10">
        <h1 className="text-center text-[2.5rem]">{title}</h1>
        {description && <p className="mt-2 text-center wrap-anywhere text-muted-foreground">{description}</p>}
        <div className="mt-8">{children}</div>
      </div>
    </div>
  )
}
