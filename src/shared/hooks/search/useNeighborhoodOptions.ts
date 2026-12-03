import { useNeighborhoodControllerFind } from '@/api/generated/api'
import { STABLE_DATA } from '@/shared/constants/ui/queryOptions'

// Opções de quartiere; com "city" mostra apenas os da cidade e encurta o label
export function useNeighborhoodOptions(city?: string) {
  const { data: neighborhoods } = useNeighborhoodControllerFind({
    filter: {
      where: { active: true },
      order: ['name ASC'],
      include: [{ relation: 'zone' }],
    },
  }, STABLE_DATA)

  return (neighborhoods ?? [])
    .filter((neighborhood) => !city || neighborhood.zone?.city === city)
    .map((neighborhood) => {
      const zone = neighborhood.zone

      const parts = !zone
        ? [neighborhood.name]
        : city
          ? [zone.name, neighborhood.name]
          : [zone.city, zone.name, neighborhood.name]

      // Município cadastrado como zona + item de mesmo nome aparece só uma vez ("Portici")
      const label = parts.filter((part, index) => part !== parts[index - 1]).join(' - ')

      return { value: neighborhood.id ?? '', label }
    })
}
