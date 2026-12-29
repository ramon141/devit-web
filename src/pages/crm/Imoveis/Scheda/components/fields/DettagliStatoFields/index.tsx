import SiteFieldBadge from '@/components/form/SiteFieldBadge'
import { toggleBoxClass } from '@/shared/lib/toggleBox'
import { Controller, useFormState, type UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Input } from '@/components/ui/form/input'
import { Textarea } from '@/components/ui/form/textarea'
import { Switch } from '@/components/ui/form/switch'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import ControlledSelectField from '@/components/form/ControlledSelectField'
import {
  getAvailabilityOptions,
  getConditionOptions,
  getFurnishedOptions,
} from '@/pages/crm/Imoveis/Scheda/schemas/propertyDetailOptions'
import type { DettagliFormValues } from '@/pages/crm/Imoveis/Scheda/hooks/forms/usePropertyDetailForm'

type DettagliStatoFieldsProps = {
  form: UseFormReturn<DettagliFormValues>
  canSeeInternalNote: boolean
}

function DettagliStatoFields({ form, canSeeInternalNote }: DettagliStatoFieldsProps) {
  const { t } = useTranslation('imoveis')
  const { register, control } = form
  const { errors } = useFormState({ control })

  return (
    <>
      <ControlledSelectField
        control={control}
        name="availability"
        siteField="detail.availability"
        label={t('scheda.dettagliStatoFields.availabilityLabel')}
        options={getAvailabilityOptions(t)}
        placeholder={t('scheda.dettagliStatoFields.availabilityPlaceholder')}
        error={errors.availability?.message}
      />

      <ControlledSelectField
        control={control}
        name="condition"
        siteField="detail.condition"
        label={t('scheda.dettagliStatoFields.conditionLabel')}
        hint={t('scheda.dettagliStatoFields.conditionHint')}
        options={getConditionOptions(t)}
        placeholder={t('scheda.dettagliStatoFields.conditionPlaceholder')}
        error={errors.condition?.message}
      />

      <ControlledSelectField
        control={control}
        name="furnished"
        siteField="detail.furnished"
        label={t('scheda.dettagliStatoFields.furnishedLabel')}
        options={getFurnishedOptions(t)}
        placeholder={t('scheda.dettagliStatoFields.furnishedPlaceholder')}
        error={errors.furnished?.message}
      />

      <FormFieldWrapper siteField="detail.exposure" label={t('scheda.dettagliStatoFields.exposureLabel')} error={errors.exposure?.message}>
        <Input {...register('exposure')} placeholder={t('scheda.dettagliStatoFields.exposurePlaceholder')} />
      </FormFieldWrapper>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(9rem,1fr))] gap-2 @sm:col-span-2">
        <Controller control={control} name="bareOwnership" render={({ field }) => (
          <label className={toggleBoxClass}>
            <Switch checked={field.value} onCheckedChange={field.onChange} />
            {t('scheda.dettagliStatoFields.bareOwnership')}
            <SiteFieldBadge siteField="detail.bareOwnership" />
          </label>
        )} />
        <Controller control={control} name="prestige" render={({ field }) => (
          <label className={toggleBoxClass}>
            <Switch checked={field.value} onCheckedChange={field.onChange} />
            {t('scheda.dettagliStatoFields.prestige')}
            <SiteFieldBadge siteField="detail.prestige" />
          </label>
        )} />
        <Controller control={control} name="newConstruction" render={({ field }) => (
          <label className={toggleBoxClass}>
            <Switch checked={field.value} onCheckedChange={field.onChange} />
            {t('scheda.dettagliStatoFields.newConstruction')}
            <SiteFieldBadge siteField="detail.newConstruction" />
          </label>
        )} />
        <Controller control={control} name="availableImmediately" render={({ field }) => (
          <label className={toggleBoxClass}>
            <Switch checked={field.value} onCheckedChange={field.onChange} />
            {t('scheda.dettagliStatoFields.availableImmediately')}
            <SiteFieldBadge siteField="detail.availableImmediately" />
          </label>
        )} />
      </div>

      {canSeeInternalNote && (
        <div className="@sm:col-span-2">
          <FormFieldWrapper
            label={t('scheda.dettagliStatoFields.internalNoteLabel')}
            hint={t('scheda.dettagliStatoFields.internalNoteHint')}
            error={errors.internalNote?.message}
          >
            <Textarea {...register('internalNote')} rows={2} />
          </FormFieldWrapper>
        </div>
      )}

      <div className="@sm:col-span-2">
        <FormFieldWrapper
          label={t('scheda.dettagliStatoFields.sharedNoteLabel')}
          hint={t('scheda.dettagliStatoFields.sharedNoteHint')}
          error={errors.sharedNote?.message}
        >
          <Textarea {...register('sharedNote')} rows={2} />
        </FormFieldWrapper>
      </div>
    </>
  )
}

export default DettagliStatoFields
