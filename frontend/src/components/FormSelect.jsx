import { useController } from 'react-hook-form'
import Field from './Field.jsx'
import FilterSelect from './FilterSelect.jsx'

export default function FormSelect({ control, name, rules, label, ...select }) {
  const { field, fieldState } = useController({ control, name, rules })
  return (
    <Field label={label} error={fieldState.error}>
      {(props) => <FilterSelect {...select} {...field} {...props} />}
    </Field>
  )
}
