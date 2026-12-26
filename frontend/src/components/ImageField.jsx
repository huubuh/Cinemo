import { useMutation } from '@tanstack/react-query'
import { useRef } from 'react'
import { useController } from 'react-hook-form'
import { uploadImage } from '../lib/uploadImage.js'
import { Button } from './ui/button.jsx'

export default function ImageField({ control, name, type, className, children }) {
  const inputRef = useRef(null)
  const upload = useMutation({ mutationFn: (file) => uploadImage(type, file) })
  const { field, fieldState } = useController({
    control,
    name,
    rules: { validate: () => !upload.isPending || 'Đợi tải ảnh xong rồi lưu' },
  })
  const error = upload.error ?? fieldState.error

  function handleFile(event) {
    const [file] = event.target.files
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
        onClick={() => inputRef.current.click()}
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
