import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { Button } from '../../components/ui/button.tsx'
import { Dialog } from '../../components/ui/dialog.tsx'
import { myReviewQuery, watchedQuery } from './reviewApi.ts'
import ReviewForm from './ReviewForm.tsx'

// Chỉ hiện khi khách đã xem phim
export default function ReviewButton({ movieId }: { movieId: string }) {
  const [open, setOpen] = useState(false)
  const { data: watched } = useQuery(watchedQuery(movieId))
  const { data: review } = useQuery({ ...myReviewQuery(movieId), enabled: watched === true })
  if (!watched || review === undefined) return null
  const label = review ? 'Sửa đánh giá' : 'Viết đánh giá'

  return (
    <>
      <Button type="button" variant="outline" onClick={() => setOpen(true)}>
        {label}
      </Button>
      {open && (
        <Dialog title={label} onClose={() => setOpen(false)}>
          <ReviewForm movieId={movieId} review={review} onSaved={() => setOpen(false)} />
        </Dialog>
      )}
    </>
  )
}
