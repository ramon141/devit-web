import { useFormState, useWatch, type UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Input } from '@/components/ui/form/input'
import InputMoney from '@/components/form/InputMoney'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import type { SaleFormValues } from '@/pages/Operazioni/Vendite/schemas/saleSchema'

type SaleFinancialFieldsProps = {
  form: UseFormReturn<SaleFormValues>
}

function SaleFinancialFields({ form }: SaleFinancialFieldsProps) {
  const { t } = useTranslation('operazioni')
  const { register, control, setValue } = form
  const { errors } = useFormState({ control })
  const finalAmount = useWatch({ control, name: 'finalAmount' })
  const commissionAmount = useWatch({ control, name: 'commissionAmount' })

  return (
    <>
      <div id="modal-field-finalAmount">
        <InputMoney
          name="finalAmount"
          label={t('vendite.financialFields.finalAmountLabel')}
          required
          value={finalAmount}
          setValue={(value) => setValue('finalAmount', value ?? '')}
          error={errors.finalAmount?.message}
        />
      </div>

      <div id="modal-field-commissionAmount">
        <InputMoney
          name="commissionAmount"
          label={t('vendite.financialFields.commissionAmountLabel')}
          value={commissionAmount}
          setValue={(value) => setValue('commissionAmount', value)}
          error={errors.commissionAmount?.message}
        />
      </div>

      <FormFieldWrapper
        id="modal-field-installmentsCount"
        label={t('vendite.financialFields.installmentsCountLabel')}
        error={errors.installmentsCount?.message}
      >
        <Input
          {...register('installmentsCount')}
          type="number"
          placeholder={t('vendite.financialFields.installmentsCountPlaceholder')}
        />
      </FormFieldWrapper>
    </>
  )
}

export default SaleFinancialFields
