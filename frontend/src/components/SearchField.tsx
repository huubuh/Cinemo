import { SearchIcon, XIcon } from 'lucide-react'
import { useEffect, useRef } from 'react'
import IconButton from './IconButton.tsx'
import { Input } from './ui/input.tsx'

const TYPING_DELAY = 250

interface SearchFieldProps {
  label: string
  value: string
  onChange: (value: string) => void
}

export default function SearchField({ label, value, onChange }: SearchFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const timerRef = useRef<number>(undefined)
  const sentRef = useRef(value)
  const onChangeRef = useRef(onChange)

  // Bộ lọc có thể đổi khi đang chờ
  useEffect(() => {
    onChangeRef.current = onChange
  })

  // Từ khóa đổi từ nơi khác
  useEffect(() => {
    if (value === sentRef.current) return
    clearTimeout(timerRef.current)
    sentRef.current = value
    if (inputRef.current) inputRef.current.value = value
  }, [value])

  useEffect(() => () => clearTimeout(timerRef.current), [])

  function send() {
    const next = inputRef.current?.value.trim()
    if (next === undefined || next === sentRef.current) return
    sentRef.current = next
    onChangeRef.current(next)
  }

  function handleType() {
    clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(send, TYPING_DELAY)
  }

  function handleClear() {
    clearTimeout(timerRef.current)
    if (!inputRef.current) return
    inputRef.current.value = ''
    inputRef.current.focus()
    send()
  }

  return (
    <div className="relative w-full sm:w-72" role="search">
      <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted-foreground" />
      <Input
        ref={inputRef}
        className="peer h-11 px-11 [&::-webkit-search-cancel-button]:hidden"
        type="search"
        aria-label={label}
        placeholder={label}
        defaultValue={value}
        maxLength={255}
        onChange={handleType}
      />
      <IconButton
        icon={XIcon}
        label="Xóa từ khóa"
        className="absolute top-0 right-0 peer-placeholder-shown:hidden"
        onClick={handleClear}
      />
    </div>
  )
}
