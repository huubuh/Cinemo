import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import FilterTabs from '../components/FilterTabs.tsx'
import ImageFrame from '../components/ImageFrame.tsx'
import QueryContent from '../components/QueryContent.tsx'
import { Button } from '../components/ui/button.tsx'
import { profileQuery } from '../features/auth/authApi.ts'
import GiftCard from '../features/gift/GiftCard.tsx'
import { activeGiftsQuery, REDEMPTION_STATUSES, redemptionsQuery } from '../features/gift/giftApi.ts'
import PointsCard from '../features/gift/PointsCard.tsx'
import RedemptionCode from '../features/gift/RedemptionCode.tsx'
import RedeemButton from '../features/gift/RedeemButton.tsx'
import { formatShortMoment } from '../lib/date.ts'
import { formatNumber } from '../lib/format.ts'
import { useSession } from '../lib/session.ts'
import { useUrlParam } from '../lib/useUrlParam.ts'

const REDEEMED = 'redeemed'
const TABS: [value: string, text: string][] = [['', 'Quà'], [REDEEMED, 'Quà đã đổi']]

export default function GiftsPage() {
  const signedIn = useSession((state) => Boolean(state.session))
  const { data: user } = useQuery({ ...profileQuery, enabled: signedIn })
  const [tab, setTab] = useUrlParam('tab', [REDEEMED])

  return (
    <div className="page-container py-12 sm:py-16">
      <title>Đổi quà | Cinemo</title>
      <h1 className="mb-8 text-[3rem] sm:text-[4rem]">Đổi quà</h1>
      <div className="grid items-start gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
        <PointsCard points={user?.loyaltyPoints}>
          <p className="text-muted-foreground tabular-nums max-lg:text-right">10.000 ₫ = 1 điểm</p>
          {!signedIn && (
            <Button asChild>
              <Link to="/login" state={{ from: '/gifts' }}>
                Đăng nhập
              </Link>
            </Button>
          )}
        </PointsCard>
        <div>
          {signedIn && (
            <div className="mb-6 flex">
              <FilterTabs label="Quà" tabs={TABS} value={tab ?? ''} onChange={setTab} />
            </div>
          )}
          {signedIn && tab === REDEEMED ? <Redemptions /> : <GiftGrid points={user?.loyaltyPoints} />}
        </div>
      </div>
    </div>
  )
}

function GiftGrid({ points }: { points?: number }) {
  const query = useQuery(activeGiftsQuery)
  return (
    <QueryContent query={query} emptyText="Chưa có quà nào">
      {(gifts) => (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
          {gifts.map((gift) => (
            <li key={gift.id}>
              <GiftCard gift={gift} action={points !== undefined && <RedeemButton gift={gift} points={points} />} />
            </li>
          ))}
        </ul>
      )}
    </QueryContent>
  )
}

function Redemptions() {
  const query = useQuery(redemptionsQuery)
  return (
    <QueryContent query={query} emptyText="Bạn chưa đổi quà nào">
      {(items) => (
        <ul className="rounded bg-card px-4 sm:px-8">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-4 border-t border-border py-4 first:border-t-0">
              <ImageFrame title="" url={item.giftImageUrl} className="size-14 shrink-0 object-contain p-1" />
              <div className="min-w-0 flex-1">
                <p className="font-semibold wrap-anywhere">{item.giftName}</p>
                <p className="text-sm/normal text-muted-foreground tabular-nums">
                  {formatShortMoment(item.createdAt)}, {formatNumber(item.pointsSpent)} điểm
                </p>
              </div>
              {item.status === 'PENDING' ? (
                <RedemptionCode redemption={item} />
              ) : (
                <p className="text-muted-foreground">{REDEMPTION_STATUSES[item.status]}</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </QueryContent>
  )
}
