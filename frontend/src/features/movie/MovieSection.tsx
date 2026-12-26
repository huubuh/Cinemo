import type { UseQueryResult } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import ErrorMessage from '../../components/ErrorMessage.tsx'
import type { Page } from '../../lib/apiClient.ts'
import { MovieGridSkeleton } from './MovieGrid.tsx'
import type { Movie } from './types.ts'

interface MovieSectionProps {
  title: string
  moreLink: string
  emptyText: string
  query: UseQueryResult<Page<Movie>>
  renderMovies: (movies: Movie[]) => ReactNode
}

export default function MovieSection({ title, moreLink, emptyText, query, renderMovies }: MovieSectionProps) {
  const { data, isPending, isLoadingError } = query
  return (
    <section className="py-12 sm:py-16">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 sm:mb-8">
        <h2>{title}</h2>
        {data && data.totalElements > 0 && (
          <Link
            to={moreLink}
            className="inline-flex min-h-11 items-center underline decoration-input underline-offset-6 hover:text-primary"
          >
            Xem cả {data.totalElements} phim
          </Link>
        )}
      </div>
      {isPending && <MovieGridSkeleton />}
      {isLoadingError && <ErrorMessage query={query} />}
      {data && (data.content.length > 0 ? renderMovies(data.content) : <p>{emptyText}</p>)}
    </section>
  )
}
