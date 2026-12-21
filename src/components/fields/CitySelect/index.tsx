import SearchableSelect from '@/components/fields/SearchableSelect'
import { useCityOptions } from '@/shared/hooks/city/useCityOptions'

type CitySelectProps = {
  cityId: string | undefined
  // Nome gravado: reconhece a cidade de registros que ainda não têm o código dela
  cityName: string | undefined
  onChange: (cityId: string, cityName: string) => void
  label: string
  placeholder?: string
  required?: boolean
  siteField?: string
  error?: string
}

const sameName = (first: string, second: string) => first.trim().toLowerCase() === second.trim().toLowerCase()

// Escolha da cidade na lista do cadastro de cidades: devolve o código e o nome dela
function CitySelect({ cityId, cityName, onChange, ...rest }: CitySelectProps) {
  const options = useCityOptions()
  const selected = cityId || options.find((option) => sameName(option.label, cityName ?? ''))?.value || ''

  return (
    <SearchableSelect
      {...rest}
      value={selected}
      options={options}
      onValueChange={(id) => onChange(id, options.find((option) => option.value === id)?.label ?? '')}
    />
  )
}

export default CitySelect
