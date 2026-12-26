import { Link } from 'react-router-dom'
import type { AuthState } from './types.ts'

export default function SentToEmail({ state, editPath }: { state: AuthState; editPath: string }) {
  return (
    <span className="inline-block max-w-full">
      {state.email}
      <Link
        to={editPath}
        state={state}
        className="py-2 pl-2 font-semibold text-foreground hover:text-primary"
        aria-label="Sửa email"
      >
        Sửa
      </Link>
    </span>
  )
}
