import { UserPlusIcon } from 'lucide-react'
import { Controller, type Control, type FieldErrors, useWatch } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import SelectField from '@/components/fields/SelectField'
import { Button } from '@/components/ui/display/button'
import SearchableSelect from '@/components/fields/SearchableSelect'
import { usePropertyCategoryControllerFind } from '@/api/generated/api'
import { PersonRole } from '@/api/generated/models'
import { usePersonSearchOptions } from '@/shared/hooks/search/usePersonSearchOptions'
import type { PropertyFormValues } from '@/pages/crm/Imoveis/schemas/propertySchema'
import { STABLE_DATA } from '@/shared/constants/ui/queryOptions'
import { categoryKindIcons } from '@/pages/crm/Imoveis/utils/categoryKindIcons'

type PropertyCategoryOwnerFieldsProps = {
  control: Control<PropertyFormValues>
  errors: FieldErrors<PropertyFormValues>
  onNewOwner?: () => void
}

function PropertyCategoryOwnerFields({
  control,
  errors,
  onNewOwner,
}: PropertyCategoryOwnerFieldsProps) {
  const { t } = useTranslation('imoveis')
  const { data: categories } = usePropertyCategoryControllerFind({ filter: { order: ['name ASC'] } }, STABLE_DATA)
  const ownerId = useWatch({ control, name: 'ownerId' })
  const {
    options: ownerOptions,
    isLoading: isLoadingOwners,
    setSearch: setOwnerSearch,
  } = usePersonSearchOptions(ownerId, PersonRole.owner)

  const categoryOptions = (categories ?? []).map((category) => ({
    value: category.id ?? '',
    label: category.name,
    icon: category.kind ? categoryKindIcons[category.kind] : undefined,
  }))

  return (
    <>
      <FormFieldWrapper
        id="property-field-categoryId"
        siteField="categoryId"
        className="@sm:col-span-2 @2xl:col-span-1"
        label={t('categoryOwnerFields.categoryLabel')}
        required
        error={errors.categoryId?.message}
      >
        <Controller
          control={control}
          name="categoryId"
          render={({ field }) => (
            <SelectField value={field.value} onValueChange={field.onChange} options={categoryOptions} />
          )}
        />
      </FormFieldWrapper>

      <div id="property-field-ownerId" className="flex flex-wrap items-end gap-2 @sm:col-span-2 @2xl:col-span-1">
        <div className="min-w-[min(14rem,100%)] flex-1">
          <Controller
            control={control}
            name="ownerId"
            render={({ field }) => (
              <SearchableSelect
                label={t('categoryOwnerFields.ownerLabel')}
                required
                value={field.value}
                onValueChange={field.onChange}
                options={ownerOptions}
                onSearchChange={setOwnerSearch}
                isLoading={isLoadingOwners}
                placeholder={t('categoryOwnerFields.ownerPlaceholder')}
                searchPlaceholder={t('categoryOwnerFields.searchClientPlaceholder')}
                error={errors.ownerId?.message}
              />
            )}
          />
        </div>

        {onNewOwner && (
          <Button type="button" variant="outline" onClick={onNewOwner}>
            <UserPlusIcon data-icon="inline-start" />
            {t('categoryOwnerFields.newOwner')}
          </Button>
        )}
      </div>
    </>
  )
}

export default PropertyCategoryOwnerFields
