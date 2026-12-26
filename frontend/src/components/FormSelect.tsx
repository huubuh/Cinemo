import { type FieldValues, useController, type UseControllerProps } from 'react-hook-form'
import Field from './Field.tsx'
import FilterSelect from './FilterSelect.tsx'
import type { SelectOptions } from './FilterSelect.tsx'

export default function FormSelect<T extends FieldValues>({
  control,
  name,
  rules,
  label,
  ...select
}: UseControllerProps<T> & SelectOptions & { label: string; autoFocus?: boolean }) {
  const { field, fieldState } = useController({ control, name, rules })
  return (
    <Field label={label} error={fieldState.error}>
      {(props) => <FilterSelect {...select} {...field} {...props} />}
    </Field>
  )
}
