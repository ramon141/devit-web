import { toggleBoxEndClass } from '@/shared/lib/toggleBox'
import { Controller } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import ModalRegister from '@/components/feedback/ModalRegister'
import FormModalFooter from '@/components/form/FormModalFooter'
import { Input } from '@/components/ui/form/input'
import CitySelect from '@/components/fields/CitySelect'
import { Switch } from '@/components/ui/form/switch'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import type { ZoneWithRelations } from '@/api/generated/models'
import { useZoneForm } from '@/pages/Amministrazione/Zone/hooks/useZoneForm'

type ZoneFormModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  zone?: ZoneWithRelations | null
}

function ZoneFormModal({ open, onOpenChange, zone }: ZoneFormModalProps) {
  const { t } = useTranslation('amministrazione')
  const { form, isSubmitting, onSubmit } = useZoneForm({
    open,
    zone,
    onSaved: () => onOpenChange(false),
  })
  const {
    register,
    control,
    formState: { errors },
  } = form

  return (
    <ModalRegister
      open={open}
      onOpenChange={onOpenChange}
      title={zone ? t('zoneFormModal.editTitle') : t('zoneFormModal.newTitle')}
    >
      <form noValidate id="modal-zone-form" onSubmit={onSubmit} className="grid w-full gap-4 sm:grid-cols-2">
        <FormFieldWrapper
          id="modal-field-name"
          label={t('zoneFormModal.nameLabel')}
          required
          error={errors.name?.message}
        >
          <Input {...register('name')} placeholder={t('zoneFormModal.namePlaceholder')} />
        </FormFieldWrapper>

        <div id="modal-field-city">
          <Controller
            control={control}
            name="cityId"
            render={({ field }) => (
              <CitySelect
                label={t('zoneFormModal.cityLabel')}
                placeholder={t('zoneFormModal.cityPlaceholder')}
                required
                cityId={field.value}
                cityName={zone?.cityRef?.name}
                onChange={(cityId) => field.onChange(cityId)}
                error={errors.cityId?.message}
              />
            )}
          />
        </div>

        <FormFieldWrapper id="modal-field-region" label={t('zoneFormModal.regionLabel')} error={errors.region?.message}>
          <Input {...register('region')} placeholder={t('zoneFormModal.regionPlaceholder')} />
        </FormFieldWrapper>

        <Controller
          control={control}
          name="active"
          render={({ field }) => (
            <label id="modal-field-active" className={toggleBoxEndClass}>
              <Switch checked={field.value} onCheckedChange={field.onChange} />
              {t('zoneFormModal.activeLabel')}
            </label>
          )}
        />

        <FormModalFooter
          id="modal-btn-actions"
          onCancel={() => onOpenChange(false)}
          isSubmitting={isSubmitting}
          className="sm:col-span-2"
        />
      </form>
    </ModalRegister>
  )
}

export default ZoneFormModal
