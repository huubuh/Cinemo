import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../../components/ui/button.jsx'
import { formatDuration } from '../../lib/format.js'
import AgeBadge from './AgeBadge.jsx'
import { categoryNames } from './categoryNames.js'
import MoviePoster from './MoviePoster.jsx'
import MovieTitle from './MovieTitle.jsx'

const FADE = { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }

export default function MovieHero({ movies }) {
  const [selectedId, setSelectedId] = useState(movies[0].id)
  const movie = movies.find((item) => item.id === selectedId) ?? movies[0]

  return (
    <section className="under-header relative isolate overflow-hidden" aria-label="Phim nổi bật">
      <AnimatePresence initial={false}>
        {movie.posterUrl && (
          <m.img
            key={movie.posterUrl}
            className="absolute inset-0 -z-20 size-full scale-130 object-cover blur-[56px] saturate-150"
            src={movie.posterUrl}
            alt=""
            {...FADE}
          />
        )}
      </AnimatePresence>
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-background/68 from-55% to-background" />
      <div className="page-container grid grid-cols-[minmax(0,240px)_44px] justify-between gap-x-4 gap-y-6 pt-4 pb-8 sm:grid-cols-[minmax(0,1fr)_260px] sm:grid-rows-[1fr_auto] sm:gap-x-10 sm:gap-y-8 sm:pt-8 sm:pb-12 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-x-16 lg:gap-y-10">
        <div className="grid sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:self-end">
          <AnimatePresence initial={false}>
            <m.div key={movie.id} className="[grid-area:1/1]" {...FADE}>
              <MoviePoster title={movie.title} url={movie.posterUrl} loading="eager" />
            </m.div>
          </AnimatePresence>
        </div>
        <div
          className="col-span-2 row-start-2 min-w-0 sm:col-span-1 sm:col-start-1 sm:row-start-1 sm:self-end"
          aria-live="polite"
        >
          <div key={movie.id} className="flex animate-rise flex-col items-start gap-4 sm:gap-6">
            <MovieTitle title={movie.title} />
            <p className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <AgeBadge rating={movie.ageRating} />
              <span>{categoryNames(movie)}</span>
              <span>{formatDuration(movie.durationMinutes)}</span>
            </p>
            {movie.description && <p className="max-w-[52ch] lg:text-lg/normal">{movie.description}</p>}
            <Button asChild>
              <Link to={`/movies/${movie.id}`}>Xem chi tiết</Link>
            </Button>
          </div>
        </div>
        {movies.length > 1 && (
          <div
            className="col-start-2 row-start-1 flex flex-col gap-2 sm:col-start-1 sm:row-start-2 sm:flex-row"
            role="group"
            aria-label="Chọn phim nổi bật"
          >
            {movies.map((item) => (
              <button
                key={item.id}
                type="button"
                className="aspect-2/3 w-11 overflow-hidden rounded bg-muted text-xs/normal opacity-55 ring-primary ring-offset-2 ring-offset-background transition-opacity hover:opacity-100 focus-visible:opacity-100 aria-pressed:opacity-100 aria-pressed:ring-2 sm:w-14"
                aria-label={item.title}
                aria-pressed={item.id === movie.id}
                onClick={() => setSelectedId(item.id)}
              >
                {item.posterUrl ? (
                  <img className="size-full object-cover" src={item.posterUrl} alt="" />
                ) : (
                  item.title
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export function MovieHeroSkeleton() {
  return <div className="under-header min-h-160 bg-card" />
}
