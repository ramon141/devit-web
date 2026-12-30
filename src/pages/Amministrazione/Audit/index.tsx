import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import ListHeader from '@/components/list/ListHeader'
import TablePagination from '@/components/list/TablePagination'
import JoyrideWrapper from '@/components/feedback/JoyrideWrapper'
import TourFab from '@/components/feedback/TourFab'
import type { SystemLog } from '@/api/generated/models'
import { useAuditLogList } from '@/pages/Amministrazione/Audit/hooks/useAuditLogList'
import { useAuditTour } from '@/pages/Amministrazione/Audit/hooks/useAuditTour'
import AuditLogTable from '@/pages/Amministrazione/Audit/components/AuditLogTable'
import AuditLogFilters from '@/pages/Amministrazione/Audit/components/AuditLogFilters'
import AuditLogDetail from '@/pages/Amministrazione/Audit/components/AuditLogDetail'
import AuditLogSummary from '@/pages/Amministrazione/Audit/components/AuditLogSummary'
import ExportCsvButton from '@/pages/Amministrazione/Audit/components/ExportCsvButton'

function Audit() {
  const { t } = useTranslation('amministrazione')
  const list = useAuditLogList()
  const [selected, setSelected] = useState<SystemLog | null>(null)
  const { run, stepIndex, tourKey, steps, handleJoyrideCallback, startTour } = useAuditTour()

  return (
    <div>
      <JoyrideWrapper
        steps={steps}
        run={run}
        stepIndex={stepIndex}
        tourKey={tourKey}
        onEvent={handleJoyrideCallback}
      />
      <TourFab onClick={startTour} />

      <ListHeader
        search={list.filters.path}
        onSearchChange={(path) => list.setFilters({ ...list.filters, path })}
        searchPlaceholder={t('auditFilters.searchPlaceholder')}
        actions={<ExportCsvButton params={list.params} />}
        filters={<AuditLogFilters filters={list.filters} onChange={list.setFilters} />}
      />

      <AuditLogSummary params={list.params} />

      <div id="audit-table">
        <AuditLogTable logs={list.logs} isLoading={list.isLoading} onSelect={setSelected} />
      </div>

      <TablePagination
        page={list.page}
        pageSize={list.pageSize}
        totalItems={list.totalItems}
        onPageChange={list.setPage}
      />

      <AuditLogDetail log={selected} onClose={() => setSelected(null)} />
    </div>
  )
}

export default Audit
