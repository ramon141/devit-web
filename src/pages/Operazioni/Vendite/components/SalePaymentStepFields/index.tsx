import { Controller, useFormState, useWatch, type UseFormReturn } from 'react-hook-form'
import FieldHint from '@/components/form/FieldHint'
import { SaleStatus } from '@/api/generated/models'
import { useTranslation } from 'react-i18next'
import { Input } from '@/components/ui/form/input'
import { Textarea } from '@/components/ui/form/textarea'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import SelectField from '@/components/fields/SelectField'
import SaleFinancialFields from '@/pages/Operazioni/Vendite/components/SaleFinancialFields'
import {
  getSaleStatusOptions,
  type SaleFormValues,
} from '@/pages/Operazioni/Vendite/schemas/saleSchema'

type SalePaymentStepFieldsProps = {
  form: UseFormReturn<SaleFormValues>
}

function SalePaymentStepFields({ form }: SalePaymentStepFieldsProps) {
  const { t } = useTranslation('operazioni')
  const { register, control } = form
  const { errors } = useFormState({ control })
  const statusOptions = getSaleStatusOptions(t)
  const status = useWatch({ control, name: 'status' })

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <FormFieldWrapper
        id="modal-field-status"
        label={t('vendite.paymentStepFields.statusLabel')}
        required
        error={errors.status?.message}
      >
        <Controller
          control={control}
          name="status"
          render={({ field }) => (
            <SelectField value={field.value} onValueChange={field.onChange} options={statusOptions} />
          )}
        />

        {status === SaleStatus.sold && <FieldHint warning>{t('hints.saleSold')}</FieldHint>}

        {status === SaleStatus.canceled && <FieldHint>{t('hints.saleCanceled')}</FieldHint>}
      </FormFieldWrapper>

      <FormFieldWrapper
        id="modal-field-deedDate"
        label={t('vendite.paymentStepFields.deedDateLabel')}
        error={errors.deedDate?.message}
      >
        <Input {...register('deedDate')} type="date" />
      </FormFieldWrapper>

      <SaleFinancialFields form={form} />

      <div id="modal-field-cancellationReason" className="sm:col-span-2">
        <FormFieldWrapper
          label={t('vendite.paymentStepFields.cancellationReasonLabel')}
          error={errors.cancellationReason?.message}
        >
          <Input {...register('cancellationReason')} />
        </FormFieldWrapper>
      </div>

      <div id="modal-field-notes" className="sm:col-span-2">
        <FormFieldWrapper label={t('vendite.paymentStepFields.notesLabel')} error={errors.notes?.message}>
          <Textarea {...register('notes')} rows={2} />
        </FormFieldWrapper>
      </div>
    </div>
  )
}

export default SalePaymentStepFields
