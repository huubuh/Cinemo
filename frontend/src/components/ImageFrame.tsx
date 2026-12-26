import { cn } from 'cn'
import { useState } from 'react'

export default function ImageFrame({ title, url, className, loading = 'lazy', style }) {
  const [failedUrl, setFailedUrl] = useState(null)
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
