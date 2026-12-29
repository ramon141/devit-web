import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import { PlusIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/display/button'
import { Input } from '@/components/ui/form/input'
import SelectField from '@/components/fields/SelectField'
import InputMoney from '@/components/form/InputMoney'
import RemovableRow from '@/components/list/RemovableRow'
import type { NewPropertyFeeFrequency } from '@/api/generated/models'
import { getFeeFrequencyOptions } from '@/pages/crm/Imoveis/Scheda/schemas/feeFrequencyOptions'
import { usePropertyFees } from '@/pages/crm/Imoveis/Scheda/hooks/usePropertyFees'
import { formatAmount } from '@/shared/utils/format/formatAmount'
import { getOptionLabel } from '@/shared/utils/convert/getOptionLabel'

type PropertyFeesManagerProps = {
  propertyId: string
}

function PropertyFeesManager({ propertyId }: PropertyFeesManagerProps) {
  const { t } = useTranslation('imoveis')
  const {
    fees,
    name,
    setName,
    amount,
    setAmount,
    frequency,
    setFrequency,
    note,
    setNote,
    missingFields,
    addFee,
    removeFee,
  } = usePropertyFees(propertyId)
  const feeFrequencyOptions = getFeeFrequencyOptions(t)

  return (
    <div className="@sm:col-span-2">
      <p className="mb-2 text-sm font-medium">{t('scheda.feesManager.title')}</p>

      <div className="grid gap-2">
        {fees.map((fee) => (
          <RemovableRow
            key={fee.id}
            confirmName={fee.name}
            onRemove={() => fee.id && removeFee(fee.id)}
          >
            <span className="text-sm">
              {fee.name} · {formatAmount(fee.amount)} · {getOptionLabel(feeFrequencyOptions, fee.frequency)}
              {fee.note && ` · ${fee.note}`}
            </span>
          </RemovableRow>
        ))}
      </div>

      <div className="mt-2 flex flex-wrap items-end gap-2">
        <FormFieldWrapper className="min-w-28 flex-1" label={t('scheda.feesManager.nameLabel')}>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t('scheda.feesManager.namePlaceholder')}
          />
        </FormFieldWrapper>
        <div className="min-w-32 flex-1">
          <FormFieldWrapper label={t('scheda.feesManager.amountLabel')}>
            <InputMoney value={amount} setValue={setAmount} name="feeAmount" />
          </FormFieldWrapper>
        </div>
        <div className="min-w-40 flex-1">
          <FormFieldWrapper label={t('scheda.feesManager.frequencyLabel')}>
            <SelectField
              value={frequency}
              onValueChange={(value) => setFrequency(value as NewPropertyFeeFrequency)}
              options={feeFrequencyOptions}
              placeholder={t('scheda.feesManager.frequencyPlaceholder')}
            />
          </FormFieldWrapper>
        </div>
        <FormFieldWrapper className="min-w-28 flex-1" label={t('scheda.feesManager.noteLabel')}>
          <Input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={t('scheda.feesManager.notePlaceholder')}
          />
        </FormFieldWrapper>
        <Button type="button" className="h-10" onClick={addFee}>
          <PlusIcon data-icon="inline-start" />
          {t('scheda.feesManager.add')}
        </Button>
      </div>

      {missingFields && (
        <p className="mt-1 text-sm text-destructive">{t('scheda.feesManager.missingFields')}</p>
      )}
    </div>
  )
}

export default PropertyFeesManager
