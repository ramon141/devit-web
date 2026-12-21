import {
  useAddressControllerCreate,
  useAddressControllerDeleteById,
  useAddressControllerUpdateById,
} from '@/api/generated/api'
import type { PersonWithRelations } from '@/api/generated/models'
import type { PersonFormValues } from '@/pages/crm/Clientes/schemas/personSchema'

export function hasAddressData(values: PersonFormValues) {
  return Boolean(
    values.country ||
      values.street ||
      values.number ||
      values.complement ||
      values.neighborhoodId ||
      values.city ||
      values.region ||
      values.postalCode
  )
}

function buildAddressData(values: PersonFormValues) {
  return {
    country: values.country || undefined,
    street: values.street || undefined,
    number: values.number || undefined,
    complement: values.complement || undefined,
    neighborhoodId: values.neighborhoodId || undefined,
    cityId: values.cityId || undefined,
    region: values.region || undefined,
    postalCode: values.postalCode || undefined,
  }
}

function buildPreviousAddressData(person: PersonWithRelations) {
  const address = person.address

  return {
    country: address?.country ?? undefined,
    street: address?.street ?? undefined,
    number: address?.number ?? undefined,
    complement: address?.complement ?? undefined,
    neighborhoodId: address?.neighborhoodId ?? undefined,
    cityId: address?.cityId ?? undefined,
    region: address?.region ?? undefined,
    postalCode: address?.postalCode ?? undefined,
  }
}

export type AddressResolution = {
  // undefined = não mexe; null = remove o vínculo; string = endereço a vincular
  addressId: string | null | undefined
  // desfaz as alterações de endereço caso o salvamento da pessoa falhe
  rollback: () => Promise<void>
}

const noop = async () => undefined

export function usePersonAddress(person?: PersonWithRelations | null) {
  const { mutateAsync: createAddress } = useAddressControllerCreate()
  const { mutateAsync: updateAddress } = useAddressControllerUpdateById()
  const { mutateAsync: deleteAddress } = useAddressControllerDeleteById()

  async function resolveAddress(values: PersonFormValues): Promise<AddressResolution> {
    const currentId = person?.addressId

    if (!hasAddressData(values)) {
      // todos os campos vazios: só desvincula (a linha pode ser usada por outro registro)
      return { addressId: currentId ? null : undefined, rollback: noop }
    }

    const data = buildAddressData(values)

    if (person && currentId) {
      await updateAddress({ id: currentId, data })

      return {
        addressId: currentId,
        rollback: async () => {
          await updateAddress({ id: currentId, data: buildPreviousAddressData(person) })
            .catch(() => undefined)
        },
      }
    }

    const created = await createAddress({ data })

    return {
      addressId: created.id,
      rollback: async () => {
        if (created.id) await deleteAddress({ id: created.id }).catch(() => undefined)
      },
    }
  }

  return { resolveAddress }
}
