import { cn } from 'cn'
import { type CSSProperties, useState } from 'react'

export interface ImageFrameProps {
  title: string
  url?: string | null
  className?: string
  loading?: 'lazy' | 'eager'
  style?: CSSProperties
}

export default function ImageFrame({ title, url, className, loading = 'lazy', style }: ImageFrameProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null)
  const shape = cn('w-full rounded bg-muted', className)

  if (!url || failedUrl === url) {
    return (
      <div
        className={cn(shape, 'flex items-center justify-center p-4 text-center font-semibold wrap-anywhere text-muted-foreground')}
        style={style}
      >
        {title}
      </div>
    )
  }
  return (
    <img
      className={cn('object-cover', shape)}
      style={style}
      src={url}
      alt={title}
      loading={loading}
      onError={() => setFailedUrl(url)}
    />
  )
}
