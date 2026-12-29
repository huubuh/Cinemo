import type { ComponentProps } from 'react'
import FormField from '../../components/FormField.tsx'

export const MONEY_RULES = {
  valueAsNumber: true,
  validate: (value: number | '') => (Number.isInteger(value) && Number(value) >= 0) || 'Nhập số tiền từ 0 trở lên',
}

export default function MoneyField(props: ComponentProps<typeof FormField>) {
  return <FormField type="number" min={0} step={1000} inputMode="numeric" {...props} />
}
