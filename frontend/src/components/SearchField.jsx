import { SearchIcon, XIcon } from 'lucide-react'
import { useEffect, useRef } from 'react'
import IconButton from './IconButton.jsx'
import { Input } from './ui/input.jsx'

const TYPING_DELAY = 250

export default function SearchField({ label, value, onChange }) {
  const inputRef = useRef(null)
  const timerRef = useRef(null)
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
    inputRef.current.value = value
  }, [value])

  useEffect(() => () => clearTimeout(timerRef.current), [])

  function send() {
    const next = inputRef.current.value.trim()
    if (next === sentRef.current) return
    sentRef.current = next
    onChangeRef.current(next)
  }

  function handleType() {
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(send, TYPING_DELAY)
  }

  function handleClear() {
    clearTimeout(timerRef.current)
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
