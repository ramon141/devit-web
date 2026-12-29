import TablePagination from '@/components/list/TablePagination'
import JoyrideWrapper from '@/components/feedback/JoyrideWrapper'
import TourFab from '@/components/feedback/TourFab'
import { useAuditLogList } from '@/pages/Amministrazione/Audit/hooks/useAuditLogList'
import { useAuditTour } from '@/pages/Amministrazione/Audit/hooks/useAuditTour'
import AuditLogTable from '@/pages/Amministrazione/Audit/components/AuditLogTable'
import AuditLogFilters from '@/pages/Amministrazione/Audit/components/AuditLogFilters'

function Audit() {
  const { logs, isLoading, totalItems, pageSize, page, setPage, filters, setFilters } =
    useAuditLogList()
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

      <AuditLogFilters filters={filters} onChange={setFilters} />

      <div id="audit-table">
        <AuditLogTable logs={logs} isLoading={isLoading} />
      </div>

      <TablePagination
        page={page}
        pageSize={pageSize}
        totalItems={totalItems}
        onPageChange={setPage}
      />
    </div>
  )
}

export default Audit
