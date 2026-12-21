import {
  useLeadCityControllerCreate,
  useLeadCityControllerDeleteById,
  useLeadCityControllerFind,
} from '@/api/generated/api'

// Sincroniza as cidades de interesse da richiesta: remove as que saíram e cria as novas
export function useLeadCities(leadId?: string) {
  const { mutateAsync: create } = useLeadCityControllerCreate()
  const { mutateAsync: remove } = useLeadCityControllerDeleteById()

  const { data: links } = useLeadCityControllerFind(
    { filter: { where: { leadId } } },
    { query: { enabled: !!leadId } }
  )

  const cityIds = (links ?? []).map((link) => link.cityId)

  async function sync(targetLeadId: string, selectedIds: string[]) {
    const current = links ?? []

    const toRemove = current.filter((link) => !selectedIds.includes(link.cityId))
    const toAdd = selectedIds.filter((id) => !current.some((link) => link.cityId === id))

    await Promise.all(toRemove.map((link) => remove({ id: link.id ?? '' })))

    await Promise.all(toAdd.map((cityId) => create({ data: { leadId: targetLeadId, cityId } })))
  }

  return { cityIds, sync }
}
