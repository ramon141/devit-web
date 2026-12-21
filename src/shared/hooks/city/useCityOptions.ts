import { useCityControllerFind } from '@/api/generated/api'
import type { SearchableSelectOption } from '@/components/fields/SearchableSelect'
import { STABLE_DATA } from '@/shared/constants/ui/queryOptions'

// Cidades ativas do cadastro, para escolha em listas. O valor é o código da cidade.
export function useCityOptions(): SearchableSelectOption[] {
  const { data } = useCityControllerFind(STABLE_DATA)

  return (data ?? []).map((city) => ({ value: city.id ?? '', label: city.name }))
}
