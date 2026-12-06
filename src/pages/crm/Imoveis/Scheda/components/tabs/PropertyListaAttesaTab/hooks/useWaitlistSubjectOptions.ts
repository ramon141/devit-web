import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLeadControllerFind, usePersonControllerFind } from '@/api/generated/api'
import { useDebouncedValue } from '@/shared/hooks/ui/useDebouncedValue'
import { toLikePattern } from '@/shared/utils/text/toLikePattern'
import type { WaitlistSubjectKind, WaitlistSubjectOption } from '../types'

const SEARCH_DELAY_MS = 300
const RESULTS_LIMIT = 30

function toKey(kind: WaitlistSubjectKind, id: string) {
  return `${kind}:${id}`
}

// Uma única busca por nome que mistura clientes (person) e solicitações (lead).
// `takenKeys` esconde quem já está na fila ("kind:id").
export function useWaitlistSubjectOptions(takenKeys: string[]) {
  const { t } = useTranslation('imoveis')
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebouncedValue(search, SEARCH_DELAY_MS)

  const filter = {
    where: debouncedSearch ? { name: { ilike: toLikePattern(debouncedSearch) } } : undefined,
    fields: { id: true, name: true },
    order: ['name ASC'],
    limit: RESULTS_LIMIT,
  }

  const { data: people, isLoading: loadingPeople } = usePersonControllerFind({ filter })
  const { data: leads, isLoading: loadingLeads } = useLeadControllerFind({ filter })

  const personOptions = (people ?? []).map((person) =>
    buildOption('person', person.id ?? '', person.name, t('scheda.waitlistTab.kindPerson')),
  )
  const leadOptions = (leads ?? []).map((lead) =>
    buildOption('lead', lead.id ?? '', lead.name, t('scheda.waitlistTab.kindLead')),
  )

  const options = [...personOptions, ...leadOptions].filter((option) => !takenKeys.includes(option.value))

  return { options, isLoading: loadingPeople || loadingLeads, setSearch }
}

function buildOption(kind: WaitlistSubjectKind, id: string, name: string, kindLabel: string): WaitlistSubjectOption {
  return { value: toKey(kind, id), label: `${name} · ${kindLabel}`, ref: { kind, id } }
}

export { toKey as toWaitlistKey }
