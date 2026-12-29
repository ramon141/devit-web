import { Controller, useFormState, type UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Input } from '@/components/ui/form/input'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import SelectField from '@/components/fields/SelectField'
import MultiSelectField from '@/components/fields/MultiSelectField'
import { usePropertyCategoryControllerFind } from '@/api/generated/api'
import { getLeadPurposeOptions, type LeadFormValues } from '@/pages/crm/Clientes/Leads/schemas/leadSchema'
import { useNeighborhoodOptions } from '@/shared/hooks/search/useNeighborhoodOptions'
import { useCityOptions } from '@/shared/hooks/city/useCityOptions'
import LeadRangeFields from '@/pages/crm/Clientes/Leads/components/form/LeadRangeFields'
import LeadFeatureFields from '@/pages/crm/Clientes/Leads/components/form/LeadFeatureFields'
import { STABLE_DATA } from '@/shared/constants/ui/queryOptions'
import { categoryKindIcons } from '@/pages/crm/Imoveis/utils/categoryKindIcons'

type LeadCriteriaFieldsProps = {
  form: UseFormReturn<LeadFormValues>
}

// Critérios da richiesta: motivo, tipologia, scadenza, zonas, faixas de busca e características
function LeadCriteriaFields({ form }: LeadCriteriaFieldsProps) {
  const { t } = useTranslation('clientes')
  const { register, control } = form
  const { errors } = useFormState({ control })
  const neighborhoodOptions = useNeighborhoodOptions()
  const cityOptions = useCityOptions()

  const { data: categories } = usePropertyCategoryControllerFind({
    filter: { where: { active: true }, order: ['displayOrder ASC', 'name ASC'] },
  }, STABLE_DATA)

  const categoryOptions = (categories ?? []).map((category) => ({
    value: category.id ?? '',
    label: category.name,
    icon: category.kind ? categoryKindIcons[category.kind] : undefined,
  }))

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <FormFieldWrapper id="modal-field-purpose" label={t('leadFormFields.purpose')} error={errors.purpose?.message}>
        <Controller
          control={control}
          name="purpose"
          render={({ field }) => (
            <SelectField
              value={field.value ?? undefined}
              onValueChange={field.onChange}
              options={getLeadPurposeOptions(t)}
              placeholder={t('leadFormFields.purposePlaceholder')}
            />
          )}
        />
      </FormFieldWrapper>

      <FormFieldWrapper id="modal-field-category" label={t('leadFormFields.category')} error={errors.categoryId?.message}>
        <Controller
          control={control}
          name="categoryId"
          render={({ field }) => (
            <SelectField
              value={field.value}
              onValueChange={field.onChange}
              options={categoryOptions}
              placeholder={t('leadFormFields.categoryPlaceholder')}
            />
          )}
        />
      </FormFieldWrapper>

      <div className="sm:col-span-2">
        <FormFieldWrapper
          id="modal-field-expiresAt"
          label={t('leadFormFields.expiresAt')}
          error={errors.expiresAt?.message}
        >
          <Input {...register('expiresAt')} type="date" />
        </FormFieldWrapper>
      </div>

      <div id="modal-field-desiredCity" className="sm:col-span-2">
        <Controller
          control={control}
          name="cityIds"
          render={({ field }) => (
            <MultiSelectField
              options={cityOptions}
              values={field.value}
              onChange={field.onChange}
              label={t('leadFormFields.desiredCity')}
              placeholder={t('leadFormFields.citiesPlaceholder')}
              searchPlaceholder={t('leadFormFields.citiesSearchPlaceholder')}
              error={errors.cityIds?.message}
            />
          )}
        />
      </div>

      <div id="modal-field-zones" className="sm:col-span-2">
        <Controller
          control={control}
          name="neighborhoodIds"
          render={({ field }) => (
            <MultiSelectField
              options={neighborhoodOptions}
              values={field.value}
              onChange={field.onChange}
              label={t('leadFormFields.zones')}
              placeholder={t('leadFormFields.zonesPlaceholder')}
              searchPlaceholder={t('leadFormFields.zonesSearchPlaceholder')}
              error={errors.neighborhoodIds?.message}
            />
          )}
        />
      </div>

      <LeadRangeFields id="modal-field-priceRange" form={form} name="Budget" label={t('leadFormFields.priceRange')} />
      <LeadRangeFields id="modal-field-areaRange" form={form} name="AreaSqm" label={t('leadFormFields.areaRange')} />
      <LeadRangeFields id="modal-field-roomsRange" form={form} name="Rooms" label={t('leadFormFields.roomsRange')} />
      <LeadRangeFields id="modal-field-bedroomsRange" form={form} name="Bedrooms" label={t('leadFormFields.bedroomsRange')} />
      <LeadRangeFields id="modal-field-bathroomsRange" form={form} name="Bathrooms" label={t('leadFormFields.bathroomsRange')} />
      <LeadRangeFields
        id="modal-field-floorRange"
        form={form}
        name="Floor"
        label={t('leadFormFields.floorRange')}
        allowNegative
      />

      <LeadFeatureFields form={form} />
    </div>
  )
}

export default LeadCriteriaFields
