import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../../components/ui/button.tsx'
import { formatDuration } from '../../lib/format.ts'
import AgeBadge from './AgeBadge.tsx'
import { categoryNames } from './categoryNames.ts'
import MovieDeck from './MovieDeck.tsx'
import MoviePoster from './MoviePoster.tsx'
import MovieTitle from './MovieTitle.tsx'
import type { Movie } from './types.ts'

const FADE = { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }

export default function MovieHero({ movies, scheduleId }: { movies: Movie[]; scheduleId: string }) {
  const [position, setPosition] = useState(0)
  const movie = movies.at(position % movies.length)!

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
      <div className="page-container grid grid-cols-[minmax(0,240px)_56px] justify-between gap-x-4 gap-y-6 pt-4 pb-8 sm:grid-cols-[minmax(0,1fr)_260px] sm:grid-rows-[1fr_auto] sm:gap-x-10 sm:gap-y-8 sm:pt-8 sm:pb-12 lg:grid-cols-[minmax(0,1fr)_400px] lg:grid-rows-[minmax(410px,1fr)_auto] lg:gap-x-16 lg:gap-y-10">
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
            {movie.description && <p className="max-w-[52ch] max-sm:line-clamp-3 lg:text-lg/normal">{movie.description}</p>}
            <Button asChild>
              <Link to={{ pathname: `/movies/${movie.id}`, hash: scheduleId }}>Đặt vé</Link>
            </Button>
          </div>
        </div>
        {movies.length > 1 && (
          <MovieDeck
            className="col-start-2 row-start-1 sm:col-start-1 sm:row-start-2"
            movies={movies}
            position={position}
            onChange={setPosition}
          />
        )}
      </div>
    </section>
  )
}

export function MovieHeroSkeleton() {
  return <div className="under-header min-h-160 bg-card" />
}
