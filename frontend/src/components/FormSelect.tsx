import { useController } from 'react-hook-form'
import Field from './Field.tsx'
import FilterSelect from './FilterSelect.tsx'

export default function FormSelect({ control, name, rules, label, ...select }) {
  const { field, fieldState } = useController({ control, name, rules })
  return (
    <Field label={label} error={fieldState.error}>
      {(props) => <FilterSelect {...select} {...field} {...props} />}
    </Field>
  )
}
