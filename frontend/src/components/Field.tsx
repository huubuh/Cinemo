import { type ReactNode, useId } from 'react'

export interface FieldLabels {
  label: string
  error?: { message?: string }
  hint?: string | null
  action?: ReactNode
}

interface ControlProps {
  id: string
  'aria-invalid': boolean
  'aria-describedby'?: string
}

interface FieldProps extends FieldLabels {
  children: (control: ControlProps) => ReactNode
}

export default function Field({ label, error, hint, action, children }: FieldProps) {
  const id = useId()
  const note = error?.message ?? hint
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-sm font-semibold">
          {label}
        </label>
        {action}
      </div>
      {children({ id, 'aria-invalid': Boolean(error), 'aria-describedby': note ? `${id}-note` : undefined })}
      {note && (
        <p id={`${id}-note`} className={`text-sm ${error ? 'text-destructive' : 'text-muted-foreground'}`}>
          {note}
        </p>
      )}
    </div>
  )
}
