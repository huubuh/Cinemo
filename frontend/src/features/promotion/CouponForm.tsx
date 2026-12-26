import { useForm, useWatch } from 'react-hook-form'
import ApiForm from '../../components/ApiForm.tsx'
import FormField from '../../components/FormField.tsx'
import FormSelect from '../../components/FormSelect.tsx'
import { toOptions } from '../../lib/format.ts'
import { END_DATE_RULES, START_DATE_RULES, toPeriodValues } from './period.ts'
import { type CouponValues, DISCOUNT_TYPES, saveCoupon } from './promotionAdminApi.ts'
import type { Coupon, Promotion } from './types.ts'

const FIELD_BY_CODE = { 1510: 'code', 1514: 'usageLimit' } as const

// Tránh NaN
const setValueAs = (value: string) => value && Number(value)

const POSITIVE = { setValueAs, min: { value: 1, message: 'Phải lớn hơn 0' } }

interface CouponFormProps {
  coupon: Partial<Coupon>
  promotions: Promotion[]
  onSaved: () => void
}

export default function CouponForm({ coupon, promotions, onSaved }: CouponFormProps) {
  const form = useForm<CouponValues>({
    defaultValues: {
      code: coupon.code ?? '',
      promotionId: coupon.promotionId ?? '',
      discountType: coupon.discountType ?? 'PERCENTAGE',
      discountValue: coupon.discountValue ?? '',
      maxDiscountAmount: coupon.maxDiscountAmount ?? '',
      minOrderAmount: coupon.minOrderAmount ?? 0,
      usageLimit: coupon.usageLimit ?? '',
      perUserLimit: coupon.perUserLimit ?? '',
      ...toPeriodValues(coupon),
      version: coupon.version,
    },
  })
  const { control, register } = form
  const { errors } = form.formState
  const isPercentage = useWatch({ control, name: 'discountType' }) === 'PERCENTAGE'
  const locked = Boolean(coupon.usedCount)

  async function handleSave(values: CouponValues) {
    await saveCoupon(coupon.id, values)
    onSaved()
  }

  return (
    <ApiForm form={form} onSubmit={handleSave} fieldByCode={FIELD_BY_CODE} savedMessage="Đã lưu mã giảm giá">
      {locked && <p className="text-sm text-muted-foreground">Mã đã có người dùng, không đổi được mã và mức giảm</p>}
      <FormField
        label="Mã"
        maxLength={50}
        autoComplete="off"
        className="uppercase"
        readOnly={locked}
        error={errors.code}
        {...register('code', {
          required: 'Mã không được để trống',
          pattern: { value: /^\s*[a-z0-9]{3,50}\s*$/i, message: 'Từ 3 đến 50 chữ cái không dấu hoặc số' },
        })}
      />
      <FormSelect
        control={control}
        name="promotionId"
        label="Ưu đãi"
        allLabel="Không công khai"
        options={promotions.map(({ id, title }) => ({ value: id, label: title }))}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <FormSelect
          control={control}
          name="discountType"
          label="Giảm theo"
          disabled={locked}
          options={toOptions(DISCOUNT_TYPES)}
        />
        <FormField
          label={isPercentage ? 'Mức giảm (%)' : 'Mức giảm (₫)'}
          type="number"
          min={1}
          readOnly={locked}
          error={errors.discountValue}
          {...register('discountValue', {
            ...POSITIVE,
            required: 'Nhập mức giảm',
            validate: (value, { discountType }) =>
              discountType !== 'PERCENTAGE' || Number(value) <= 100 || 'Tối đa 100%',
          })}
        />
        {isPercentage && (
          <FormField
            label="Giảm tối đa (₫)"
            type="number"
            min={1}
            placeholder="Không giới hạn"
            readOnly={locked}
            error={errors.maxDiscountAmount}
            {...register('maxDiscountAmount', POSITIVE)}
          />
        )}
        <FormField
          label="Đơn tối thiểu (₫)"
          type="number"
          min={0}
          error={errors.minOrderAmount}
          {...register('minOrderAmount', {
            setValueAs,
            required: 'Nhập đơn tối thiểu',
            min: { value: 0, message: 'Không được âm' },
          })}
        />
        <FormField
          label="Tổng lượt dùng"
          type="number"
          min={1}
          placeholder="Không giới hạn"
          error={errors.usageLimit}
          {...register('usageLimit', POSITIVE)}
        />
        <FormField
          label="Lượt mỗi khách"
          type="number"
          min={1}
          placeholder="Không giới hạn"
          error={errors.perUserLimit}
          {...register('perUserLimit', POSITIVE)}
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          label="Áp dụng từ"
          type="date"
          error={errors.startDate}
          {...register('startDate', START_DATE_RULES)}
        />
        <FormField
          label="Đến hết"
          type="date"
          error={errors.endDate}
          {...register('endDate', END_DATE_RULES)}
        />
      </div>
    </ApiForm>
  )
}
