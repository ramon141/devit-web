import { useTranslation } from 'react-i18next'
import { useUserControllerFind } from '@/api/generated/api'
import { AuditLogAction } from '@/api/generated/models/auditLogAction'
import { AuditLogWithRelationsCategory } from '@/api/generated/models/auditLogWithRelationsCategory'
import { AuditLogWithRelationsSource } from '@/api/generated/models/auditLogWithRelationsSource'
import { AUDIT_ENTITIES } from '@/shared/constants/ui/auditEntities'

export function useAuditFilterOptions() {
  const { t } = useTranslation('amministrazione')
  const { data: users } = useUserControllerFind({ filter: { order: ['fullName ASC'] } })

  const toOptions = (values: readonly string[], prefix: string) =>
    values.map((value) => ({ value, label: t(`${prefix}.${value}`, { defaultValue: value }) }))

  return {
    actions: toOptions(Object.values(AuditLogAction), 'auditLogTable.actions'),
    entities: toOptions(AUDIT_ENTITIES, 'auditLogTable.entities')
      .sort((first, second) => first.label.localeCompare(second.label)),
    sources: toOptions(Object.values(AuditLogWithRelationsSource), 'auditFilters.sources'),
    categories: toOptions(Object.values(AuditLogWithRelationsCategory), 'auditFilters.categories'),
    users: (users ?? []).map((user) => ({ value: user.id ?? '', label: user.fullName })),
  }
}
