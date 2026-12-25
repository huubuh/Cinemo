import { EyeIcon, EyeOffIcon } from 'lucide-react'
import { useState } from 'react'
import Field from './Field.jsx'
import { Button } from './ui/button.jsx'
import { Input } from './ui/input.jsx'
import { Textarea } from './ui/textarea.jsx'

export default function FormField({ label, error, hint, action, type = 'text', children, ...props }) {
  const [visible, setVisible] = useState(false)
  const isPassword = type === 'password'
  return (
    <Field label={label} error={error} hint={hint} action={action}>
      {(control) =>
        props.rows ? (
          <Textarea {...control} {...props} />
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
