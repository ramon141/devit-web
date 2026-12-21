import { useNeighborhoodControllerFind } from '@/api/generated/api'
import type { ZoneWithRelations } from '@/api/generated/models'
import { STABLE_DATA } from '@/shared/constants/ui/queryOptions'

// Opções de quartiere; com o nome da cidade mostra apenas os da cidade e encurta o label
export function useNeighborhoodOptions(city?: string) {
  const { data: neighborhoods } = useNeighborhoodControllerFind({
    filter: {
      where: { active: true },
      order: ['name ASC'],
      include: [{ relation: 'zone', scope: { include: [{ relation: 'cityRef' }] } }],
    },
  }, STABLE_DATA)

  return (neighborhoods ?? [])
    .filter((neighborhood) => !city || (neighborhood.zone as ZoneWithRelations | undefined)?.cityRef?.name === city)
    .map((neighborhood) => {
      const zone = neighborhood.zone as ZoneWithRelations | undefined

      const parts = !zone
        ? [neighborhood.name]
        : city
          ? [zone.name, neighborhood.name]
          : [zone.cityRef?.name, zone.name, neighborhood.name]

      // Município cadastrado como zona + item de mesmo nome aparece só uma vez ("Portici")
      const label = parts.filter((part, index) => part !== parts[index - 1]).join(' - ')

      return { value: neighborhood.id ?? '', label }
    })
}
