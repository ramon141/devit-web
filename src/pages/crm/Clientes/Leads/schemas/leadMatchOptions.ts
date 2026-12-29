import type { TFunction } from 'i18next'
import { LeadPropertyContactStatus } from '@/api/generated/models'

const CONTACT_STATUS_DOTS: Record<string, string> = {
  to_contact: 'bg-amber-500',
  contacted: 'bg-sky-500',
  not_interested: 'bg-red-500',
  visit_scheduled: 'bg-emerald-500',
}

export function getLeadContactStatusOptions(t: TFunction<'clientes'>) {
  return Object.values(LeadPropertyContactStatus).map((status) => ({
    value: status,
    label: t(`leadContactStatusOptions.${status}`),
    dotClassName: CONTACT_STATUS_DOTS[status],
  }))
}

type ContactStatusValue = NonNullable<LeadPropertyContactStatus>

export function isLeadContactStatus(value: string): value is ContactStatusValue {
  return Object.values<string>(LeadPropertyContactStatus).includes(value)
}
