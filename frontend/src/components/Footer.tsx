import { Link } from 'react-router-dom'
import { Button } from './ui/button.tsx'

type FooterEntry = [label: string, to?: string]

const COLUMNS: { title: string; links: FooterEntry[] }[] = [
  {
    title: 'Khám phá',
    links: [
      ['Phim đang chiếu', '/movies'],
      ['Phim sắp chiếu', '/movies?status=UPCOMING'],
      ['Hệ thống rạp', '/cinemas'],
      ['Ưu đãi'],
    ],
  },
  {
    title: 'Hỗ trợ',
    links: [['Câu hỏi thường gặp'], ['Đổi và hoàn vé'], ['Liên hệ'], ['Tuyển dụng']],
  },
  {
    title: 'Theo dõi',
    links: [['Facebook'], ['Instagram'], ['TikTok'], ['YouTube']],
  },
]

const LEGAL: FooterEntry[] = [['Điều khoản sử dụng'], ['Chính sách bảo mật']]

function FooterLink({ link: [label, to] }: { link: FooterEntry }) {
  const className = 'inline-flex min-h-11 cursor-pointer items-center transition-colors hover:text-primary'
  return to ? (
    <Link to={to} className={className}>
      {label}
    </Link>
  ) : (
    <a className={className}>{label}</a>
  )
}

export default function Footer() {
  return (
    <footer className="mt-8 border-t border-border">
      <div className="page-container">
        <div className="grid gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16">
          <div className="flex flex-col items-start gap-6">
            <p className="font-display text-[2.5rem]/[1.12] font-bold sm:text-[4rem]/[1.12]">
              Hôm nay
              <br />
              xem gì?
            </p>
            <Button asChild>
              <Link to="/movies">Chọn phim</Link>
            </Button>
          </div>
          <nav className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3" aria-label="Menu cuối trang">
            {COLUMNS.map(({ title, links }) => (
              <div key={title}>
                <p className="mb-2 text-sm/normal text-muted-foreground">{title}</p>
                <ul>
                  {links.map((link) => (
                    <li key={link[0]}>
                      <FooterLink link={link} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="flex flex-col gap-x-8 border-t border-border py-4 text-sm/normal text-muted-foreground sm:flex-row sm:items-center">
          <p className="py-2">© Cinemo</p>
          <div className="flex flex-wrap gap-x-8 sm:ml-auto">
            {LEGAL.map((link) => (
              <FooterLink key={link[0]} link={link} />
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
