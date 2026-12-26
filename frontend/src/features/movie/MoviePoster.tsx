import { useState } from 'react'

const SHAPE = 'aspect-2/3 w-full rounded bg-muted'

export default function MoviePoster({ title, url, loading = 'lazy', style }) {
  const [failedUrl, setFailedUrl] = useState(null)

  if (!url || failedUrl === url) {
    return (
      <div
        className={`${SHAPE} flex items-center justify-center p-4 text-center font-semibold wrap-anywhere text-muted-foreground`}
        style={style}
      >
        {title}
      </div>
    )
  }
  return (
    <img
      className={`${SHAPE} object-cover`}
      style={style}
      src={url}
      alt={title}
      loading={loading}
      onError={() => setFailedUrl(url)}
    />
  )
}
