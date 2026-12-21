import { useFormState, useWatch, type UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import CitySelect from '@/components/fields/CitySelect'
import type { PropertyFormValues } from '@/pages/crm/Imoveis/schemas/propertySchema'

type PropertyCityFieldProps = {
  form: UseFormReturn<PropertyFormValues>
}

// Cidade do imóvel, escolhida no cadastro de cidades; o nome acompanha o código no formulário
function PropertyCityField({ form }: PropertyCityFieldProps) {
  const { t } = useTranslation('imoveis')
  const { control, setValue } = form
  const { errors } = useFormState({ control })
  const cityId = useWatch({ control, name: 'cityId' })
  const cityName = useWatch({ control, name: 'city' })

  function selectCity(cityId: string, cityName: string) {
    setValue('cityId', cityId, { shouldDirty: true })
    setValue('city', cityName, { shouldValidate: true, shouldDirty: true })
  }

  return (
    <div id="property-field-city">
      <CitySelect
        label={t('locationTab.cityLabel')}
        placeholder={t('locationTab.cityPlaceholder')}
        required
        siteField="city"
        cityId={cityId}
        cityName={cityName}
        onChange={selectCity}
        error={errors.city?.message}
      />
    </div>
  )
}

export default PropertyCityField
