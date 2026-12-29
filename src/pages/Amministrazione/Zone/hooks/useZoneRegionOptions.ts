import { useZoneControllerFind } from '@/api/generated/api'

// Províncias já usadas nas zonas cadastradas, sem repetir
export function useZoneRegionOptions() {
  const { data } = useZoneControllerFind({ filter: { fields: { region: true } } })
  const regions = new Set((data ?? []).flatMap((zone) => (zone.region ? [zone.region] : [])))

  return [...regions].sort().map((region) => ({ value: region, label: region }))
}
