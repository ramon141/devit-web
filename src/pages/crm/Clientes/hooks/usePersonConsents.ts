import { useQueryClient } from '@tanstack/react-query'
import {
  getCommunicationOptOutControllerFindQueryKey,
  useCommunicationOptOutControllerCreate,
  useCommunicationOptOutControllerDeleteById,
  useCommunicationOptOutControllerFind,
} from '@/api/generated/api'
import {
  CommunicationOptOutChannel,
  type CommunicationOptOut,
} from '@/api/generated/models'

export type PersonConsents = {
  consentEmail: boolean
  consentWhatsapp: boolean
}

export const defaultPersonConsents: PersonConsents = {
  consentEmail: true,
  consentWhatsapp: true,
}

const CHANNEL_FIELDS = [
  { channel: CommunicationOptOutChannel.email, field: 'consentEmail' },
  { channel: CommunicationOptOutChannel.whatsapp, field: 'consentWhatsapp' },
] as const

// Existir linha de opt-out para o canal significa consentimento desligado
export function optOutsToConsents(optOuts: CommunicationOptOut[]): PersonConsents {
  const hasOptOut = (channel: CommunicationOptOutChannel) =>
    optOuts.some((optOut) => optOut.channel === channel)

  return {
    consentEmail: !hasOptOut(CommunicationOptOutChannel.email),
    consentWhatsapp: !hasOptOut(CommunicationOptOutChannel.whatsapp),
  }
}

// Lê e grava o consentimento da pessoa na tabela de opt-outs do Marketing
export function usePersonConsents(personId?: string) {
  const queryClient = useQueryClient()
  const { mutateAsync: createOptOut } = useCommunicationOptOutControllerCreate()
  const { mutateAsync: deleteOptOut } = useCommunicationOptOutControllerDeleteById()

  const { data: optOuts, isSuccess } = useCommunicationOptOutControllerFind(
    { filter: { where: { personId: personId ?? '' } } },
    { query: { enabled: !!personId } }
  )

  const consents = personId && optOuts ? optOutsToConsents(optOuts) : defaultPersonConsents

  async function syncChannel(
    targetId: string,
    existing: CommunicationOptOut[],
    channel: CommunicationOptOutChannel,
    enabled: boolean
  ) {
    const row = existing.find((optOut) => optOut.channel === channel)

    if (!enabled && !row) {
      await createOptOut({ data: { personId: targetId, channel } })
    }

    if (enabled && row?.id) {
      await deleteOptOut({ id: row.id })
    }
  }

  // targetId: id devolvido na criação ou o id da pessoa editada
  async function syncConsents(targetId: string, values: PersonConsents) {
    const existing = targetId === personId ? (optOuts ?? []) : []

    for (const { channel, field } of CHANNEL_FIELDS) {
      await syncChannel(targetId, existing, channel, values[field])
    }

    // a aba Rimozioni do Marketing reflete a mudança na hora
    await queryClient.invalidateQueries({
      queryKey: getCommunicationOptOutControllerFindQueryKey(),
    })
  }

  // sem personId (criação) não há o que carregar
  const consentsReady = !personId || isSuccess

  return { consents, consentsReady, syncConsents }
}
