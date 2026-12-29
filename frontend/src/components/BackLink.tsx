import { ArrowLeftIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link, type To } from 'react-router-dom'

export default function BackLink({ to, children }: { to: To; children: ReactNode }) {
  return (
    <Link to={to} className="mb-4 inline-flex min-h-11 items-center gap-2 hover:text-primary print:hidden">
      <ArrowLeftIcon className="size-5" />
      {children}
    </Link>
  )
}
