import { useMutation } from '@tanstack/react-query'
import { type ChangeEvent, useRef } from 'react'
import { type Control, useController, useWatch } from 'react-hook-form'
import { Button } from '../../components/ui/button.tsx'
import { uploadPoster } from './movieAdminApi.ts'
import MoviePoster from './MoviePoster.tsx'
import type { MovieValues } from './types.ts'

export default function PosterField({ control }: { control: Control<MovieValues> }) {
  const inputRef = useRef<HTMLInputElement>(null)
  const title = useWatch({ control, name: 'title' })
  const upload = useMutation({ mutationFn: uploadPoster })
  const { field, fieldState } = useController({
    control,
    name: 'posterUrl',
    rules: { validate: () => !upload.isPending || 'Đợi tải ảnh xong rồi lưu' },
  })
  const error = upload.error ?? fieldState.error

  function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (file) upload.mutate(file, { onSuccess: field.onChange })
  }

  return (
    <div className="flex w-full max-w-60 flex-col gap-3">
      <MoviePoster title={title || 'Poster'} url={field.value} />
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        hidden
        onChange={handleFile}
      />
      <Button
        ref={field.ref}
        type="button"
        variant="outline"
        disabled={upload.isPending}
        onClick={() => inputRef.current?.click()}
      >
        {upload.isPending ? 'Đang tải ảnh…' : field.value ? 'Đổi ảnh' : 'Tải ảnh lên'}
      </Button>
      {field.value && !upload.isPending && (
        <Button type="button" variant="ghost" onClick={() => field.onChange('')}>
          Bỏ ảnh
        </Button>
      )}
      {error && (
        <p className="text-sm text-destructive" role="alert">
          {error.message}
        </p>
      )}
    </div>
  )
}
