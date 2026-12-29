import { useTranslation } from 'react-i18next'
import SelectField from '@/components/fields/SelectField'
import { PersonSelect } from '@/components/fields/RemoteSelects'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import type { PropertyFiltersValues } from '@/pages/crm/Imoveis/hooks/usePropertyList'

type PropertyFiltersOwnerOrderByProps = {
  filters: PropertyFiltersValues
  update: (patch: Partial<PropertyFiltersValues>) => void
}

function PropertyFiltersOwnerOrderBy({ filters, update }: PropertyFiltersOwnerOrderByProps) {
  const { t } = useTranslation('imoveis')

  const orderByOptions = [
    { value: 'createdAt_desc', label: t('filters.orderBy.createdAtDesc') },
    { value: 'createdAt_asc', label: t('filters.orderBy.createdAtAsc') },
    { value: 'code_asc', label: t('filters.orderBy.codeAsc') },
    { value: 'code_desc', label: t('filters.orderBy.codeDesc') },
    { value: 'salePrice_asc', label: t('filters.orderBy.salePriceAsc') },
    { value: 'salePrice_desc', label: t('filters.orderBy.salePriceDesc') },
  ]

  return (
    <>
      <div className="col-span-2">
        <FormFieldWrapper label={t('filters.ownerLabel')}>
          <PersonSelect
            value={filters.ownerId}
            onValueChange={(value) => update({ ownerId: value })}
            placeholder={t('filters.ownerPlaceholder')}
            searchPlaceholder={t('filters.searchClientPlaceholder')}
          />
        </FormFieldWrapper>
      </div>

      <FormFieldWrapper className="@max-lg:col-span-2" label={t('filters.orderByLabel')}>
        <SelectField
          value={filters.orderBy}
          onValueChange={(value) => update({ orderBy: value as PropertyFiltersValues['orderBy'] })}
          options={orderByOptions}
          placeholder={t('filters.orderByPlaceholder')}
        />
      </FormFieldWrapper>
    </>
  )
}

export default PropertyFiltersOwnerOrderBy
