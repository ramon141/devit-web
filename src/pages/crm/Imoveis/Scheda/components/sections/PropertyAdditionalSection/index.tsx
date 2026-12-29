import { Controller, type UseFormReturn } from 'react-hook-form'
import SelectField from '@/components/fields/SelectField'
import SiteFieldBadge from '@/components/form/SiteFieldBadge'
import { Switch } from '@/components/ui/form/switch'
import { toggleBoxClass } from '@/shared/lib/toggleBox'
import {
  getBuildingClassOptions,
  getEnergyClassOptions,
  getKitchenTypeOptions,
} from '@/pages/crm/Imoveis/Scheda/schemas/additionalDetailOptions'
import { useTranslation } from 'react-i18next'
import { Input } from '@/components/ui/form/input'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import type { AdditionalFormValues } from '@/pages/crm/Imoveis/Scheda/hooks/forms/usePropertyAdditionalForm'

const FLAGS = ['hasIncome', 'equipmentIncluded'] as const

type PropertyAdditionalSectionProps = {
  form: UseFormReturn<AdditionalFormValues>
}

function PropertyAdditionalSection({ form }: PropertyAdditionalSectionProps) {
  const { t } = useTranslation('imoveis')
  const { register, control } = form

  return (
    <div className="grid gap-4 @sm:col-span-2 @sm:grid-cols-2">
      <p className="text-sm font-medium @sm:col-span-2">{t('scheda.additionalSection.title')}</p>

      <FormFieldWrapper siteField="additionalDetail.roomsCount" label={t('scheda.additionalSection.roomsCountLabel')}>
        <Input {...register('roomsCount')} type="number" />
      </FormFieldWrapper>
      <FormFieldWrapper siteField="additionalDetail.quality" label={t('scheda.additionalSection.qualityLabel')}>
        <Input {...register('quality')} />
      </FormFieldWrapper>
      <FormFieldWrapper siteField="additionalDetail.habitability" label={t('scheda.additionalSection.habitabilityLabel')}>
        <Input {...register('habitability')} />
      </FormFieldWrapper>
      <FormFieldWrapper siteField="additionalDetail.windowFrames" label={t('scheda.additionalSection.windowFramesLabel')}>
        <Input {...register('windowFrames')} />
      </FormFieldWrapper>
      <FormFieldWrapper siteField="additionalDetail.energyClass" label={t('scheda.additionalSection.energyClassLabel')}>
        <Controller control={control} name="energyClass" render={({ field }) => (
          <SelectField value={field.value} onValueChange={field.onChange} options={getEnergyClassOptions()} />
        )} />
      </FormFieldWrapper>
      <FormFieldWrapper siteField="additionalDetail.kitchenType" label={t('scheda.additionalSection.kitchenTypeLabel')}>
        <Controller control={control} name="kitchenType" render={({ field }) => (
          <SelectField value={field.value} onValueChange={field.onChange} options={getKitchenTypeOptions(t)} />
        )} />
      </FormFieldWrapper>
      <FormFieldWrapper siteField="additionalDetail.buildingClass" label={t('scheda.additionalSection.buildingClassLabel')}>
        <Controller control={control} name="buildingClass" render={({ field }) => (
          <SelectField value={field.value} onValueChange={field.onChange} options={getBuildingClassOptions(t)} />
        )} />
      </FormFieldWrapper>
      <FormFieldWrapper siteField="additionalDetail.boxCapacity" label={t('scheda.additionalSection.boxCapacityLabel')}>
        <Input {...register('boxCapacity')} />
      </FormFieldWrapper>
      <FormFieldWrapper siteField="additionalDetail.boxDoorWidthM" label={t('scheda.additionalSection.boxDoorWidthLabel')}>
        <Input {...register('boxDoorWidthM')} type="number" step="0.01" />
      </FormFieldWrapper>
      <FormFieldWrapper siteField="additionalDetail.separateBoxAreaSqm" label={t('scheda.additionalSection.separateBoxAreaLabel')}>
        <Input {...register('separateBoxAreaSqm')} type="number" step="0.01" />
      </FormFieldWrapper>
      <div className="@sm:col-span-2">
        <FormFieldWrapper siteField="additionalDetail.separateBoxPrice" label={t('scheda.additionalSection.separateBoxPriceLabel')}>
          <Input {...register('separateBoxPrice')} type="number" step="0.01" />
        </FormFieldWrapper>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(9rem,1fr))] gap-2 @sm:col-span-2">
        {FLAGS.map((name) => (
          <Controller key={name} control={control} name={name} render={({ field }) => (
            <label className={toggleBoxClass}>
              <Switch checked={field.value} onCheckedChange={field.onChange} />
              {t(`scheda.additionalSection.${name}`)}
              <SiteFieldBadge siteField={`additionalDetail.${name}`} />
            </label>
          )} />
        ))}
      </div>
    </div>
  )
}

export default PropertyAdditionalSection
