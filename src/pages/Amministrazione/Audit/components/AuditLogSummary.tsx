import { ActivityIcon, ClipboardListIcon, ListIcon, TriangleAlertIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import StatTiles from '@/components/list/StatTiles'
import { useSystemLogControllerFind } from '@/api/generated/api'
import type { SystemLogControllerFindParams } from '@/api/generated/models'
import { KEEP_PREVIOUS_DATA } from '@/shared/constants/ui/queryOptions'

function useLogTotal(params: SystemLogControllerFindParams) {
  const { data, isLoading } = useSystemLogControllerFind({ ...params, limit: 1 }, KEEP_PREVIOUS_DATA)

  return { total: data?.total ?? 0, isLoading }
}

// Totais por tipo, respeitando os demais filtros da tela
function AuditLogSummary({ params }: { params: SystemLogControllerFindParams }) {
  const { t } = useTranslation('amministrazione')
  const all = useLogTotal({ ...params, type: undefined })
  const audit = useLogTotal({ ...params, type: 'AUDIT' })
  const request = useLogTotal({ ...params, type: 'REQUEST' })
  const error = useLogTotal({ ...params, type: 'ERROR' })

  const stats = [
    { label: t('auditSummary.total'), value: all.total, icon: ListIcon, tone: 'bg-amber-100 text-amber-700' },
    { label: t('auditSummary.audit'), value: audit.total, icon: ClipboardListIcon, tone: 'bg-emerald-100 text-emerald-700' },
    { label: t('auditSummary.request'), value: request.total, icon: ActivityIcon, tone: 'bg-violet-100 text-violet-700' },
    { label: t('auditSummary.error'), value: error.total, icon: TriangleAlertIcon, tone: 'bg-red-100 text-red-700' },
  ]

  return (
    <StatTiles
      stats={stats}
      isLoading={all.isLoading}
      className="mb-4 grid-cols-2 lg:grid-cols-4"
    />
  )
}

export default AuditLogSummary
