import { normalizePhone } from '@/shared/utils/format/formatPhone'
import { emptyStringsToNull } from '@/shared/utils/convert/emptyStringsToNull'
import { toISODateOrNull } from '@/shared/utils/convert/toISODateOrNull'
import {
  usePersonControllerCreate,
  usePersonControllerUpdateById,
} from '@/api/generated/api'
import type { Person, PersonWithRelations } from '@/api/generated/models'
import { usePersonAddress } from '@/pages/crm/Clientes/hooks/usePersonAddress'
import type { PersonConsents } from '@/pages/crm/Clientes/hooks/usePersonConsents'
import type { PersonFormValues } from '@/pages/crm/Clientes/schemas/personSchema'

// Monta o payload da Person (consentimentos ficam fora, vão para os opt-outs)
export function buildPersonPayload(values: PersonFormValues, addressId?: string | null) {
  const data = emptyStringsToNull({
    name: values.name,
    lastName: values.lastName,
    nickname: values.nickname,
    personType: values.personType,
    profession: values.profession,
    pec: values.pec,
    website: values.website,
    role: values.role,
    email: values.email,
    phone: normalizePhone(values.phone ?? ''),
    secondaryPhone: normalizePhone(values.secondaryPhone ?? ''),
    tertiaryPhone: normalizePhone(values.tertiaryPhone ?? ''),
    documentType: values.documentType,
    documentNumber: values.documentNumber,
    notes: values.notes,
    active: values.active,
    addressId,
  })

  const payload = {
    ...data,
    ageRange: values.ageRange || null,
    acquisitionSource: values.acquisitionSource || null,
    acquisitionSourceOther:
      values.acquisitionSource === 'other' ? values.acquisitionSourceOther?.trim() || null : null,
    // a API espera date-time ISO completo para birthDate; o
    // <input type="date"> só devolve "YYYY-MM-DD" e era enviado cru, o
    // que a API rejeitava com 422 (formato inválido)
    birthDate: toISODateOrNull(values.birthDate),
    responsibleBrokerId: values.responsibleBrokerId || null,
  }

  return payload
}

type UsePersonSaveProps = {
  person?: PersonWithRelations | null
  onCreated?: (created: Person) => void
  syncConsents: (personId: string, values: PersonConsents) => Promise<unknown>
}

export function usePersonSave({ person, onCreated, syncConsents }: UsePersonSaveProps) {
  const { resolveAddress } = usePersonAddress(person)
  const { mutateAsync: create, isPending: creating } = usePersonControllerCreate()
  const { mutateAsync: update, isPending: updating } = usePersonControllerUpdateById()

  async function persistPerson(values: PersonFormValues, addressId?: string | null) {
    const payload = buildPersonPayload(values, addressId)

    if (person?.id) {
      await update({ id: person.id, data: payload })

      return { id: person.id, created: undefined }
    }

    const created = await create({ data: payload })

    return { id: created.id, created }
  }

  async function savePerson(values: PersonFormValues) {
    const address = await resolveAddress(values)
    let saved: Awaited<ReturnType<typeof persistPerson>>

    try {
      saved = await persistPerson(values, address.addressId)
    } catch (error) {
      // endereço criado/alterado antes da pessoa: desfaz se o salvamento falhar
      await address.rollback()

      throw error
    }

    if (!saved.id) {
      throw new Error('Person id missing')
    }

    // a pessoa já foi salva: falha nos consentimentos não pode reprovar o salvamento
    // (senão o modal fica aberto e reenviar duplicaria a pessoa)
    const consentsFailed = await syncConsents(saved.id, values)
      .then(() => false)
      .catch(() => true)

    if (saved.created) onCreated?.(saved.created)

    return { ...saved, consentsFailed }
  }

  return { savePerson, isSaving: creating || updating }
}
