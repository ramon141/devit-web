import { toggleBoxEndClass } from '@/shared/lib/toggleBox'
import { cn } from '@/shared/lib/utils'
import FieldHint from '@/components/form/FieldHint'
import { Controller, type UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Input } from '@/components/ui/form/input'
import { Switch } from '@/components/ui/form/switch'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import SelectField from '@/components/fields/SelectField'
import type { HeatingFormValues } from '@/pages/crm/Imoveis/Scheda/hooks/forms/usePropertyHeatingForm'

type PropertyHeatingSectionProps = {
  form: UseFormReturn<HeatingFormValues>
}

function PropertyHeatingSection({ form }: PropertyHeatingSectionProps) {
  const { t } = useTranslation('imoveis')
  const { register, control } = form

  const heatingTypeOptions = [
    { value: 'autonomous', label: t('scheda.heatingSection.typeOptions.autonomous') },
    { value: 'centralized', label: t('scheda.heatingSection.typeOptions.centralized') },
    { value: 'none', label: t('scheda.heatingSection.typeOptions.none') },
  ]

  return (
    <div className="grid gap-4 @sm:col-span-2 @sm:grid-cols-2">
      <p className="text-sm font-medium @sm:col-span-2">{t('scheda.heatingSection.title')}</p>
      <FieldHint className="@sm:col-span-2">{t('scheda.registryNote')}</FieldHint>

      <FormFieldWrapper label={t('scheda.heatingSection.typeLabel')}>
        <Controller control={control} name="heatingType" render={({ field }) => (
          <SelectField
            value={field.value}
            onValueChange={field.onChange}
            options={heatingTypeOptions}
            placeholder={t('scheda.heatingSection.typePlaceholder')}
          />
        )} />
      </FormFieldWrapper>
      <FormFieldWrapper label={t('scheda.heatingSection.fuelLabel')}>
        <Input {...register('fuel')} placeholder={t('scheda.heatingSection.fuelPlaceholder')} />
      </FormFieldWrapper>
      <FormFieldWrapper label={t('scheda.heatingSection.systemLabel')}>
        <Input {...register('system')} placeholder={t('scheda.heatingSection.systemPlaceholder')} />
      </FormFieldWrapper>
      <FormFieldWrapper label={t('scheda.heatingSection.monthlyCostLabel')}>
        <Input {...register('monthlyCost')} type="number" />
      </FormFieldWrapper>

      <Controller control={control} name="hasRadiators" render={({ field }) => (
        <label className={cn(toggleBoxEndClass, '@sm:col-span-2')}>
          <Switch checked={field.value} onCheckedChange={field.onChange} />
          {t('scheda.heatingSection.hasRadiators')}
        </label>
      )} />
    </div>
  )
}

export default PropertyHeatingSection
