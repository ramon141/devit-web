import { useEffect } from 'react'
import { Controller, useFormState, useWatch, type UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Input } from '@/components/ui/form/input'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import SelectField from '@/components/fields/SelectField'
import { getRatingOptions, getMediationOptions } from '@/pages/crm/Imoveis/Scheda/schemas/propertyDetailOptions'
import type { DettagliFormValues } from '@/pages/crm/Imoveis/Scheda/hooks/forms/usePropertyDetailForm'
import { usePropertyTypeOptions } from '@/pages/crm/Imoveis/hooks/form/usePropertyTypeOptions'

type DettagliMainFieldsProps = {
  form: UseFormReturn<DettagliFormValues>
  categoryId: string
}

function DettagliMainFields({ form, categoryId }: DettagliMainFieldsProps) {
  const { t } = useTranslation('imoveis')
  const { register, control, setValue } = form
  const { errors } = useFormState({ control })
  const renewable = useWatch({ control, name: 'mediationRenewable' }) === 'yes'
  const subtype = useWatch({ control, name: 'subtype' })
  const { options: typeOptions, hasTypes, isOtherKindValue } = usePropertyTypeOptions(categoryId, subtype)

  // Trocou a categoria: a tipologia da outra categoria é limpa para não ser salva por engano
  useEffect(() => {
    if (isOtherKindValue) setValue('subtype', '', { shouldDirty: true })
  }, [isOtherKindValue, setValue])

  return (
    <>
      <FormFieldWrapper label={t('scheda.dettagliMainFields.acquisitionDateLabel')} error={errors.acquisitionDate?.message}>
        <Input {...register('acquisitionDate')} type="date" />
      </FormFieldWrapper>

      <FormFieldWrapper label={t('scheda.dettagliMainFields.ratingLabel')} error={errors.rating?.message}>
        <Controller control={control} name="rating" render={({ field }) => (
          <SelectField value={field.value} onValueChange={field.onChange} options={getRatingOptions(t)} />
        )} />
      </FormFieldWrapper>

      <FormFieldWrapper
        label={t('scheda.dettagliMainFields.mediationTypeLabel')}
        hint={t('scheda.dettagliMainFields.mediationTypeHint')}
        error={errors.mediationType?.message}
      >
        <Controller control={control} name="mediationType" render={({ field }) => (
          <SelectField
            value={field.value}
            onValueChange={field.onChange}
            options={getMediationOptions(t)}
            placeholder={t('scheda.dettagliMainFields.mediationTypePlaceholder')}
          />
        )} />
      </FormFieldWrapper>

      <FormFieldWrapper
        label={t('scheda.dettagliMainFields.mediationExpiresAtLabel')}
        error={errors.mediationExpiresAt?.message}
      >
        <Input {...register('mediationExpiresAt')} type="date" />
      </FormFieldWrapper>

      <FormFieldWrapper
        label={t('scheda.dettagliMainFields.mediationRenewableLabel')}
        error={errors.mediationRenewable?.message}
      >
        <Controller control={control} name="mediationRenewable" render={({ field }) => (
          <SelectField
            value={field.value}
            onValueChange={field.onChange}
            options={[
              { value: 'yes', label: t('scheda.dettagliMainFields.yes') },
              { value: 'no', label: t('scheda.dettagliMainFields.no') },
            ]}
          />
        )} />
      </FormFieldWrapper>

      {renewable && (
        <FormFieldWrapper
          label={t('scheda.dettagliMainFields.mediationRenewalMonthsLabel')}
          error={errors.mediationRenewalMonths?.message}
        >
          <Input {...register('mediationRenewalMonths')} type="number" min={1} step={1} />
        </FormFieldWrapper>
      )}

      <FormFieldWrapper siteField="detail.subtype" label={t('scheda.dettagliMainFields.subtypeLabel')} error={errors.subtype?.message}>
        {hasTypes ? (
          <Controller control={control} name="subtype" render={({ field }) => (
            <SelectField
              value={field.value}
              onValueChange={field.onChange}
              options={typeOptions}
              placeholder={t('scheda.dettagliMainFields.subtypeSelectPlaceholder')}
            />
          )} />
        ) : (
          <Input {...register('subtype')} placeholder={t('scheda.dettagliMainFields.subtypePlaceholder')} />
        )}
      </FormFieldWrapper>

      <FormFieldWrapper label={t('scheda.dettagliMainFields.mediationFeeClientLabel')} error={errors.mediationFeeClientPct?.message}>
        <Input {...register('mediationFeeClientPct')} type="number" step="0.01" />
      </FormFieldWrapper>

      <div className={renewable ? '@sm:col-span-2' : undefined}>
        <FormFieldWrapper label={t('scheda.dettagliMainFields.mediationFeeOwnerLabel')} error={errors.mediationFeeOwnerPct?.message}>
          <Input {...register('mediationFeeOwnerPct')} type="number" step="0.01" />
        </FormFieldWrapper>
      </div>
    </>
  )
}

export default DettagliMainFields
