import { cn } from 'cn'
import ImageFrame from '../../components/ImageFrame.tsx'
import type { ImageFrameProps } from '../../components/ImageFrame.tsx'

export default function MoviePoster({ className, ...props }: ImageFrameProps) {
  return <ImageFrame className={cn('aspect-2/3', className)} {...props} />
}
