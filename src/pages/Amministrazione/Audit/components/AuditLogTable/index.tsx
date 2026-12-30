import { useTranslation } from 'react-i18next'
import DataTable, { type DataTableColumn } from '@/components/list/DataTable'
import { StatusBadge } from '@/components/ui/display/status-badge'
import type { SystemLog } from '@/api/generated/models'
import { formatDateTime } from '@/shared/utils/format/formatDate'

type AuditLogTableProps = {
  logs: SystemLog[]
  isLoading: boolean
  onSelect: (log: SystemLog) => void
}

function AuditLogTable({ logs, isLoading, onSelect }: AuditLogTableProps) {
  const { t } = useTranslation('amministrazione')

  const columns: DataTableColumn<SystemLog>[] = [
    { header: t('auditLogTable.columns.date'), cell: (log) => formatDateTime(log.createdAt ?? undefined) },
    { header: t('auditLogTable.columns.user'), cell: (log) => log.userEmail ?? '—' },
    {
      header: t('auditLogTable.columns.action'),
      cell: (log) =>
        log.action ? (
          <StatusBadge value={log.action}>{t(`auditLogTable.actions.${log.action}`)}</StatusBadge>
        ) : '—',
    },
    {
      header: t('auditLogTable.columns.entity'),
      cell: (log) =>
        log.entity ? t(`auditLogTable.entities.${log.entity}`, { defaultValue: log.entity }) : '—',
    },
    {
      header: t('auditLogTable.columns.request'),
      cellClassName: 'max-w-64 truncate text-xs text-muted-foreground',
      cell: (log) => (log.path ? `${log.method} ${log.path}` : '—'),
    },
    {
      header: t('auditLogTable.columns.status'),
      cell: (log) => (
        <span className={log.errorMessage ? 'font-medium text-destructive' : ''}>
          {log.statusCode ?? '—'}
        </span>
      ),
    },
  ]

  return (
    <DataTable
      columns={columns}
      data={logs}
      keyExtractor={(log) => String(log.id ?? '')}
      isLoading={isLoading}
      emptyMessage={t('auditLogTable.empty')}
      onRowClick={onSelect}
    />
  )
}

export default AuditLogTable
