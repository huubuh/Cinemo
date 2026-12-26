import { useMutation } from '@tanstack/react-query'
import { type ChangeEvent, type ReactNode, useRef } from 'react'
import { type FieldValues, useController, type UseControllerProps } from 'react-hook-form'
import { type ImageType, uploadImage } from '../lib/uploadImage.ts'
import { Button } from './ui/button.tsx'

interface ImageFieldProps<T extends FieldValues> extends Pick<UseControllerProps<T>, 'control' | 'name'> {
  type: ImageType
  className?: string
  children: (url: string) => ReactNode
}

export default function ImageField<T extends FieldValues>({
  control,
  name,
  type,
  className,
  children,
}: ImageFieldProps<T>) {
  const inputRef = useRef<HTMLInputElement>(null)
  const upload = useMutation({ mutationFn: (file: File) => uploadImage(type, file) })
  const { field, fieldState } = useController({
    control,
    name,
    rules: { validate: () => !upload.isPending || 'Đợi tải ảnh xong rồi lưu' },
  })
  const error = upload.error ?? fieldState.error

  function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (file) upload.mutate(file, { onSuccess: field.onChange })
  }

  return (
    <div className={className}>
      {children(field.value)}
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
