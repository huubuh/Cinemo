import { EyeIcon, EyeOffIcon } from 'lucide-react'
import ActionButton from '../../components/ActionButton.tsx'
import StatusBadge from '../../components/StatusBadge.tsx'
import { TableActionsCell, TableCell, TableRow } from '../../components/ui/table.tsx'
import { formatShortMoment } from '../../lib/date.ts'
import { REVIEW_STATUSES, toggleReview } from './reviewAdminApi.ts'
import Stars from './Stars.tsx'
import type { AdminReview } from './types.ts'

export default function AdminReviewRow({ review }: { review: AdminReview }) {
  const visible = review.status === 'VISIBLE'
  return (
    <TableRow>
      <TableCell className="wrap-anywhere">
        <p className="font-semibold">{review.movieTitle}</p>
        <p className="text-sm text-muted-foreground tabular-nums">{formatShortMoment(review.createdAt)}</p>
      </TableCell>
      <TableCell className="wrap-anywhere">
        <p>{review.authorName}</p>
        <p className="text-sm text-muted-foreground">{review.authorEmail}</p>
      </TableCell>
      <TableCell className="wrap-anywhere">
        <Stars rating={review.rating} />
        <p className="max-w-[60ch] whitespace-pre-line">{review.comment}</p>
      </TableCell>
      <TableCell>
        <StatusBadge tone={visible ? 'success' : 'destructive'}>{REVIEW_STATUSES[review.status]}</StatusBadge>
      </TableCell>
      <TableActionsCell>
        <ActionButton
          icon={visible ? EyeOffIcon : EyeIcon}
          label={visible ? 'Ẩn' : 'Hiện'}
          action={() => toggleReview(review)}
        />
      </TableActionsCell>
    </TableRow>
  )
}
