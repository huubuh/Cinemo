import QrScanner from 'qr-scanner'
import { useEffect, useRef, useState } from 'react'
import FormError from '../../components/FormError.tsx'
import { Button } from '../../components/ui/button.tsx'

const SCAN_WIDTH = 640
const REPEAT_GAP = 2000

// Trang HTTP không có mediaDevices
const canScan = 'mediaDevices' in navigator

// Chỉ quét phần hình đang thấy
function visibleArea({ videoWidth, videoHeight, clientWidth, clientHeight }: HTMLVideoElement): QrScanner.ScanRegion {
  const ratio = clientWidth / clientHeight
  const width = Math.round(Math.min(videoWidth, videoHeight * ratio))
  const height = Math.round(width / ratio)
  return {
    x: Math.round((videoWidth - width) / 2),
    y: Math.round((videoHeight - height) / 2),
    width,
    height,
    downScaledWidth: SCAN_WIDTH,
    downScaledHeight: Math.round(SCAN_WIDTH / ratio),
  }
}

export default function CameraScanner({ paused, onScan }: { paused: boolean; onScan: (code: string) => void }) {
  const frameRef = useRef<HTMLDivElement>(null)
  const latestRef = useRef({ paused, onScan })
  const [failed, setFailed] = useState(!canScan)

  useEffect(() => {
    latestRef.current = { paused, onScan }
  })

  useEffect(() => {
    const frame = frameRef.current
    if (failed || !frame) return
    let closed = false
    let last = { code: '', seenAt: 0 }
    // Video riêng mỗi lần mở vì qr-scanner tắt trễ
    const video = document.createElement('video')
    video.className = 'size-full object-cover'
    frame.append(video)

    function handleCode({ data }: QrScanner.ScanResult) {
      const now = Date.now()
      // Vé còn trước camera thì không quét lại
      const repeated = data === last.code && now - last.seenAt < REPEAT_GAP
      // aria-hidden là đang có hộp thoại che
      const paused = latestRef.current.paused || frame?.closest('[aria-hidden="true"]')
      if (!repeated && paused) return
      last = { code: data, seenAt: now }
      if (!repeated) latestRef.current.onScan(data)
    }

    const scanner = new QrScanner(video, handleCode, {
      returnDetailedScanResult: true,
      calculateScanRegion: visibleArea,
      maxScansPerSecond: 10,
    })
    scanner.start().catch(() => {
      if (!closed) setFailed(true)
    })
    return () => {
      closed = true
      scanner.destroy()
      video.remove()
    }
  }, [failed])

  if (failed) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 rounded bg-card p-4">
        <FormError message={canScan ? 'Không mở được camera' : 'Camera chỉ mở được qua HTTPS'} />
        {canScan && (
          <Button type="button" variant="outline" size="sm" onClick={() => setFailed(false)}>
            Thử lại
          </Button>
        )}
      </div>
    )
  }
  return (
    <div className="relative aspect-4/3 overflow-hidden rounded bg-card">
      <div ref={frameRef} className="size-full" />
      <div className="pointer-events-none absolute inset-0 m-auto aspect-square h-3/4 rounded-lg border-2 border-primary" />
    </div>
  )
}
