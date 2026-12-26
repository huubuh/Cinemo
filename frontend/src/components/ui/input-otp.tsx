import { cn } from 'cn'
import { OTPInput, type OTPInputProps, REGEXP_ONLY_DIGITS, type SlotProps } from 'input-otp'

// shadcn/ui, đã chỉnh
type InputOTPProps = Omit<OTPInputProps, 'render' | 'children'>

function InputOTP(props: InputOTPProps) {
  return (
    <OTPInput
      data-slot="input-otp"
      inputMode="numeric"
      autoComplete="one-time-code"
      pattern={REGEXP_ONLY_DIGITS}
      pasteTransformer={(text) => text.replace(/\D/g, '')}
      containerClassName="grid auto-cols-fr grid-flow-col gap-2"
      render={({ slots }) => slots.map((slot, index) => <Slot key={index} {...slot} invalid={props['aria-invalid']} />)}
      {...props}
    />
  )
}

function Slot({ char, isActive, hasFakeCaret, invalid }: SlotProps & { invalid: InputOTPProps['aria-invalid'] }) {
  return (
    <div
      className={cn(
        'flex h-14 items-center justify-center rounded-md border border-input text-2xl font-semibold tabular-nums transition-colors',
        invalid && 'border-destructive',
        isActive && 'border-primary ring-1 ring-primary',
      )}
    >
      {char}
      {hasFakeCaret && <div className="h-6 w-px animate-pulse bg-foreground" />}
    </div>
  )
}

export { InputOTP }
