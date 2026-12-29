import { type FormEvent, type ReactNode, useRef } from 'react'
import { Button } from '../../components/ui/button.tsx'
import { Input } from '../../components/ui/input.tsx'
import CameraScanner from './CameraScanner.tsx'

// Tránh bật bàn phím điện thoại che camera
const hasKeyboard = window.matchMedia('(pointer: fine)').matches

interface ScanPanelProps {
  label: string
  submitLabel: string
  pending: boolean
  onScan: (code: string) => void
  children: ReactNode
}

export default function ScanPanel({ label, submitLabel, pending, onScan, children }: ScanPanelProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  // Máy quét cầm tay gõ mã rồi Enter
  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const input = inputRef.current
    const code = input?.value.trim()
    if (!input || !code || pending) return
    input.value = ''
    input.focus()
    onScan(code)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-8">
      <CameraScanner paused={pending} onScan={onScan} />
      <div className="max-lg:empty:-mt-6 lg:row-span-2" aria-live="polite">
        {children}
      </div>
      <form className="flex items-start gap-3" onSubmit={handleSubmit}>
        <Input
          ref={inputRef}
          autoFocus={hasKeyboard}
          autoComplete="off"
          spellCheck={false}
          maxLength={255}
          className="min-w-0 flex-1"
          aria-label={label}
          placeholder={label}
        />
        <Button type="submit" variant="outline" size="lg" disabled={pending}>
          {submitLabel}
        </Button>
      </form>
    </div>
  )
}
