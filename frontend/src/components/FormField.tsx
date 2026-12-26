import { EyeIcon, EyeOffIcon } from 'lucide-react'
import { type ComponentProps, useState } from 'react'
import Field from './Field.tsx'
import type { FieldLabels } from './Field.tsx'
import { Button } from './ui/button.tsx'
import { Input } from './ui/input.tsx'
import { Textarea } from './ui/textarea.tsx'

interface FormFieldProps extends FieldLabels, ComponentProps<'input'> {
  rows?: number
}

export default function FormField({ label, error, hint, action, type = 'text', children, ...props }: FormFieldProps) {
  const [visible, setVisible] = useState(false)
  const isPassword = type === 'password'
  return (
    <Field label={label} error={error} hint={hint} action={action}>
      {(control) =>
        props.rows ? (
          <Textarea {...control} {...(props as ComponentProps<'textarea'>)} />
        ) : (
          <div className="relative">
            <Input
              {...control}
              type={isPassword && visible ? 'text' : type}
              className={isPassword ? 'pr-12' : undefined}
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
            {children}
          </div>
        )
      }
    </Field>
  )
}
