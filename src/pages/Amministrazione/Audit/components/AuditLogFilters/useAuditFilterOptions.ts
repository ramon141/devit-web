import { useTranslation } from 'react-i18next'
import {
  useSystemLogControllerGetEntities,
  useUserControllerFind,
} from '@/api/generated/api'
import { SystemLogAction } from '@/api/generated/models/systemLogAction'

const LOG_TYPES = ['AUDIT', 'REQUEST', 'ERROR']
const STATUS_CODES = [200, 201, 204, 400, 401, 403, 404, 409, 422, 429, 500]

export function useAuditFilterOptions() {
  const { t } = useTranslation('amministrazione')
  const { data: users } = useUserControllerFind({ filter: { order: ['fullName ASC'] } })
  const { data: entities } = useSystemLogControllerGetEntities()

  const toOptions = (values: readonly string[], prefix: string) =>
    values.map((value) => ({ value, label: t(`${prefix}.${value}`, { defaultValue: value }) }))

  return {
    types: toOptions(LOG_TYPES, 'auditFilters.types'),
    actions: toOptions(
      Object.values(SystemLogAction).filter((action) => action !== null),
      'auditLogTable.actions',
    ),
    entities: toOptions(entities ?? [], 'auditLogTable.entities')
      .sort((first, second) => first.label.localeCompare(second.label)),
    users: (users ?? []).map((user) => ({ value: user.id ?? '', label: user.fullName })),
    statusCodes: STATUS_CODES.map((code) => ({ value: String(code), label: String(code) })),
  }
}
