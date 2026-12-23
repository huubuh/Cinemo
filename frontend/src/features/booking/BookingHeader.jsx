import { Link } from 'react-router-dom'

export default function BookingHeader() {
  return (
    <header>
      <div className="page-container flex h-(--header-height) items-center">
        <Link to="/" className="inline-flex min-h-11 items-center font-display text-[2rem] font-bold">
          Cinemo
        </Link>
      </div>
    </header>
  )
}
