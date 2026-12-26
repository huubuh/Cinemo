import { type Control, useWatch } from 'react-hook-form'
import ImageField from '../../components/ImageField.tsx'
import MoviePoster from './MoviePoster.tsx'
import type { MovieValues } from './types.ts'

export default function PosterField({ control }: { control: Control<MovieValues> }) {
  const title = useWatch({ control, name: 'title' })
  return (
    <ImageField control={control} name="posterUrl" type="POSTER" className="flex w-full max-w-60 flex-col gap-3">
      {(url) => <MoviePoster title={title || 'Poster'} url={url} className="bg-card" />}
    </ImageField>
  )
}
