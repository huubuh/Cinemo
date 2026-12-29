import { QrCodeIcon } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { useState } from 'react'
import { Button } from '../../components/ui/button.tsx'
import { Dialog } from '../../components/ui/dialog.tsx'
import type { GiftRedemption } from './types.ts'

export default function RedemptionCode({ redemption }: { redemption: GiftRedemption }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button type="button" variant="outline" size="sm" onClick={() => setOpen(true)}>
        <QrCodeIcon />
        Mã nhận
      </Button>
      {open && (
        <Dialog title={redemption.giftName} className="max-w-80" onClose={() => setOpen(false)}>
          <QRCodeSVG value={redemption.code} size={248} marginSize={3} className="h-auto w-full rounded" title="Mã QR nhận quà" />
          <p className="mt-3 text-center text-xl font-semibold tabular-nums">{redemption.code}</p>
        </Dialog>
      )}
    </>
  )
}
