import SiteFieldBadge from '@/components/form/SiteFieldBadge'
import { toggleBoxClass } from '@/shared/lib/toggleBox'
import { Controller, useWatch, type UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Input } from '@/components/ui/form/input'
import { Switch } from '@/components/ui/form/switch'
import { Separator } from '@/components/ui/display/separator'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import type { LocationDetailFormValues } from '@/pages/crm/Imoveis/Scheda/hooks/forms/usePropertyLocationDetailForm'
import PropertyLocationMapField from '@/pages/crm/Imoveis/Scheda/components/parts/PropertyLocationMapField'

type PropertyLocationDetailSectionProps = {
  form: UseFormReturn<LocationDetailFormValues>
}

function PropertyLocationDetailSection({ form }: PropertyLocationDetailSectionProps) {
  const { t } = useTranslation('imoveis')
  const {
    register,
    control,
    setValue,
    formState: { errors },
  } = form
  const latitude = useWatch({ control, name: 'latitude' })
  const longitude = useWatch({ control, name: 'longitude' })

  function handleMapSelect(coords: { latitude: number; longitude: number }) {
    setValue('latitude', coords.latitude.toFixed(6), { shouldDirty: true })
    setValue('longitude', coords.longitude.toFixed(6), { shouldDirty: true })
  }

  return (
    <div className="grid grid-cols-1 gap-4 @sm:col-span-2 @sm:grid-cols-2">
      <Separator className="@sm:col-span-2" />
      <p className="text-sm font-medium @sm:col-span-2">{t('scheda.locationDetailSection.title')}</p>

      <PropertyLocationMapField
        latitude={latitude}
        longitude={longitude}
        onSelect={handleMapSelect}
      />

      <div className="@sm:col-span-2">
        <Controller control={control} name="showExactLocation" render={({ field }) => (
          <label className={toggleBoxClass}>
            <Switch checked={field.value} onCheckedChange={field.onChange} />
            {t('scheda.locationDetailSection.showExactLocation')}
          </label>
        )} />
        <p className="mt-1 text-xs text-muted-foreground">
          {t('scheda.locationDetailSection.showExactLocationHint')}
        </p>
      </div>

      <FormFieldWrapper
        label={t('scheda.locationDetailSection.latitudeLabel')}
        error={errors.latitude?.message}
      >
        <Input {...register('latitude')} type="number" step="0.000001" />
      </FormFieldWrapper>
      <FormFieldWrapper
        label={t('scheda.locationDetailSection.longitudeLabel')}
        error={errors.longitude?.message}
      >
        <Input {...register('longitude')} type="number" step="0.000001" />
      </FormFieldWrapper>

      <FormFieldWrapper label={t('scheda.locationDetailSection.positionLabel')}>
        <Input {...register('position')} placeholder={t('scheda.locationDetailSection.positionPlaceholder')} />
      </FormFieldWrapper>
      <FormFieldWrapper
        label={t('scheda.locationDetailSection.distanceToWaterLabel')}
        error={errors.distanceToWaterM?.message}
      >
        <Input {...register('distanceToWaterM')} type="number" />
      </FormFieldWrapper>
      <FormFieldWrapper siteField="locationDetail.floorNumber" label={t('scheda.locationDetailSection.floorLabel')}>
        <Input {...register('floorNumber')} type="number" />
      </FormFieldWrapper>
      <FormFieldWrapper
        siteField="locationDetail.totalFloors"
        label={t('scheda.locationDetailSection.totalFloorsLabel')}
        error={errors.totalFloors?.message}
      >
        <Input {...register('totalFloors')} type="number" />
      </FormFieldWrapper>
      <FormFieldWrapper
        siteField="locationDetail.builtYear"
        label={t('scheda.locationDetailSection.builtYearLabel')}
        error={errors.builtYear?.message}
      >
        <Input {...register('builtYear')} type="number" />
      </FormFieldWrapper>
      <FormFieldWrapper
        label={t('scheda.locationDetailSection.totalUnitsLabel')}
        error={errors.totalUnitsInBuilding?.message}
      >
        <Input {...register('totalUnitsInBuilding')} type="number" />
      </FormFieldWrapper>
      <div className="@sm:col-span-2">
        <FormFieldWrapper
          siteField="locationDetail.usableAreaSqm"
          label={t('scheda.locationDetailSection.usableAreaLabel')}
          error={errors.usableAreaSqm?.message}
        >
          <Input {...register('usableAreaSqm')} type="number" />
        </FormFieldWrapper>
      </div>

      <div className="grid grid-cols-1 gap-2 @xs:grid-cols-2 @sm:col-span-2">
        <Controller control={control} name="hasElevator" render={({ field }) => (
          <label className={toggleBoxClass}>
            <Switch checked={field.value} onCheckedChange={field.onChange} />
            {t('scheda.locationDetailSection.hasElevator')}
            <SiteFieldBadge siteField="locationDetail.hasElevator" />
          </label>
        )} />
        <Controller control={control} name="hasArchitecturalBarriers" render={({ field }) => (
          <label className={toggleBoxClass}>
            <Switch checked={field.value} onCheckedChange={field.onChange} />
            {t('scheda.locationDetailSection.hasArchitecturalBarriers')}
          </label>
        )} />
      </div>
    </div>
  )
}

export default PropertyLocationDetailSection
