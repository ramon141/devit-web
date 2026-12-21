import { useWatch, type UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import CitySelect from '@/components/fields/CitySelect'
import type { PersonFormValues } from '@/pages/crm/Clientes/schemas/personSchema'

type PersonCityFieldProps = {
  form: UseFormReturn<PersonFormValues>
  error?: string
}

// Cidade do cliente, escolhida no cadastro de cidades; o nome acompanha o código no formulário
function PersonCityField({ form, error }: PersonCityFieldProps) {
  const { t } = useTranslation('clientes')
  const cityId = useWatch({ control: form.control, name: 'cityId' })
  const cityName = useWatch({ control: form.control, name: 'city' })

  function selectCity(cityId: string, cityName: string) {
    form.setValue('cityId', cityId, { shouldDirty: true })
    form.setValue('city', cityName, { shouldValidate: true, shouldDirty: true })
  }

  return (
    <div id="modal-field-city">
      <CitySelect
        label={t('personFormFields.city')}
        placeholder={t('personFormFields.cityPlaceholder')}
        cityId={cityId}
        cityName={cityName}
        onChange={selectCity}
        error={error}
      />
    </div>
  )
}

export default PersonCityField
