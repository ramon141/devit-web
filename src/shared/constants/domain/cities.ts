import type { Address, City } from '@/api/generated/models'

// Único país atendido por enquanto: grava-se sempre, sem perguntar no formulário
export const DEFAULT_COUNTRY = 'Italia'

// Carrega o endereço junto com a cidade do cadastro
export const ADDRESS_WITH_CITY_INCLUDE = {
  relation: 'address' as const,
  scope: { include: [{ relation: 'cityRef' as const }] },
}


type AddressWithCity = Address & { cityRef?: City | null }

// Nome da cidade de um endereço carregado com ADDRESS_WITH_CITY_INCLUDE; vazio quando não há cidade ligada
export function getAddressCityName(address?: Address | null): string {
  return (address as AddressWithCity | undefined | null)?.cityRef?.name ?? ''
}
