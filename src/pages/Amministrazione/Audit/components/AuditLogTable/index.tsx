import { StatusBadge } from '@/components/ui/display/status-badge'
import { useTranslation } from 'react-i18next'
import DataTable, { type DataTableColumn } from '@/components/list/DataTable'
import { useUserControllerFind } from '@/api/generated/api'
import type { AuditLog } from '@/api/generated/models'
import { AuditLogAction } from '@/api/generated/models/auditLogAction'
import { formatDateTime } from '@/shared/utils/format/formatDate'

type AuditLogTableProps = {
  logs: AuditLog[]
  isLoading: boolean
}

function AuditLogTable({ logs, isLoading }: AuditLogTableProps) {
  const { t } = useTranslation('amministrazione')

  const actionLabels: Record<string, string> = Object.fromEntries(
    Object.values(AuditLogAction).map(action => [
      action,
      t(`auditLogTable.actions.${action}`),
    ]),
  )

  const userIds = [...new Set(logs.flatMap((log) => (log.userId ? [log.userId] : [])))]
  const { data: users } = useUserControllerFind(
    { filter: { where: { id: { inq: userIds } } } },
    { query: { enabled: userIds.length > 0 } },
  )
  const userNames = new Map((users ?? []).map((user) => [user.id, user.fullName]))

  const columns: DataTableColumn<AuditLog>[] = [
    {
      header: t('auditLogTable.columns.action'),
      cell: (log) => <StatusBadge value={log.action}>{actionLabels[log.action] ?? log.action}</StatusBadge>,
    },
    {
      header: t('auditLogTable.columns.entity'),
      cell: (log) => (
        <span className="font-medium">
          {t(`auditLogTable.entities.${log.entity}`, { defaultValue: log.entity })}
        </span>
      ),
    },
    {
      header: t('auditLogTable.columns.entityId'),
      cellClassName: 'max-w-40 truncate text-xs text-muted-foreground',
      cell: (log) => log.entityId ?? '—',
    },
    {
      header: t('auditLogTable.columns.user'),
      cell: (log) => (log.userId ? (userNames.get(log.userId) ?? log.userId) : '—'),
    },
    { header: t('auditLogTable.columns.date'), cell: (log) => formatDateTime(log.createdAt) },
  ]

  return (
    <DataTable
      columns={columns}
      data={logs}
      keyExtractor={(log) => String(log.id ?? '')}
      isLoading={isLoading}
      emptyMessage={t('auditLogTable.empty')}
    />
  )
}

export default AuditLogTable
