import { EyeIcon, EyeOffIcon } from 'lucide-react'
import { useId, useState } from 'react'
import { Button } from './ui/button.jsx'
import { Input } from './ui/input.jsx'

export default function FormField({ label, error, hint, action, type = 'text', ...props }) {
  const id = useId()
  const [visible, setVisible] = useState(false)
  const isPassword = type === 'password'
  const note = error?.message ?? hint
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-sm font-semibold">
          {label}
        </label>
        {action}
      </div>
      <div className="relative">
        <Input
          id={id}
          type={isPassword && visible ? 'text' : type}
          className={isPassword ? 'pr-12' : undefined}
          aria-invalid={Boolean(error)}
          aria-describedby={note ? `${id}-note` : undefined}
          {...props}
        />
        {isPassword && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="absolute top-0.5 right-0.5"
            aria-label="Hiện mật khẩu"
            aria-pressed={visible}
            onClick={() => setVisible(!visible)}
          >
            {visible ? <EyeOffIcon /> : <EyeIcon />}
          </Button>
        )}
      </div>
      {note && (
        <p id={`${id}-note`} className={`text-sm ${error ? 'text-destructive' : 'text-muted-foreground'}`}>
          {note}
        </p>
      )}
    </div>
  )
}
