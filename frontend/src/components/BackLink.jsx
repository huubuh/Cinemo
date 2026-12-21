import { ArrowLeftIcon } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function BackLink({ to, children }) {
  return (
    <Link to={to} className="mb-4 inline-flex min-h-11 items-center gap-2 hover:text-primary">
      <ArrowLeftIcon className="size-5" />
      {children}
    </Link>
  )
}
