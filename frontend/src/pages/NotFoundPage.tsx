import { Link } from 'react-router-dom'
import { Button } from '../components/ui/button.tsx'

export default function NotFoundPage() {
  return (
    <div className="page-container flex flex-col items-start gap-6 py-16">
      <title>Không tìm thấy trang | Cinemo</title>
      <h1>Không tìm thấy trang</h1>
      <Button asChild>
        <Link to="/">Về trang chủ</Link>
      </Button>
    </div>
  )
}
