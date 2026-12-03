import { useTranslation } from 'react-i18next'
import AppLayout from '@/components/layout/shell/AppLayout'
import { FilePlus2Icon } from 'lucide-react'
import ListToolbar from '@/components/list/ListToolbar'
import ExportMenu from '@/components/list/ExportMenu'
import PageHeaderAction from '@/components/layout/page/PageHeaderAction'
import TablePagination from '@/components/list/TablePagination'
import JoyrideWrapper from '@/components/feedback/JoyrideWrapper'
import TourFab from '@/components/feedback/TourFab'
import type { PurchaseProposalWithRelations } from '@/api/generated/models'
import { useProposalList } from '@/pages/crm/Proposte/hooks/useProposalList'
import { useEditModalState } from '@/shared/hooks/ui/useEditModalState'
import { useProposteTour, MODAL_TOUR_START_STEP } from '@/pages/crm/Proposte/hooks/useProposteTour'
import { useTourModalSync } from '@/shared/hooks/tour/useTourModalSync'
import ProposalFilters from '@/pages/crm/Proposte/components/ProposalFilters'
import ProposalTable from '@/pages/crm/Proposte/components/ProposalTable'
import ProposalFormModal from '@/pages/crm/Proposte/components/ProposalFormModal'

function Proposte() {
  const { t } = useTranslation('proposte')
  const {
    proposals,
    where,
    brokerParams,
    isLoading,
    totalItems,
    pageSize,
    page,
    setPage,
    search,
    onSearchChange,
    filters,
    setFilters,
  } = useProposalList()
  const { open, setOpen, editing, openNew, openEdit } =
    useEditModalState<PurchaseProposalWithRelations>()
  const { run, stepIndex, tourKey, steps, handleJoyrideCallback, startTour, stopTour } =
    useProposteTour()

  useTourModalSync({
    run,
    stepIndex,
    modalStartStep: MODAL_TOUR_START_STEP,
    isOpen: open,
    openModal: openNew,
    closeModal: () => setOpen(false),
    steps,
  })

  function handleModalOpenChange(nextOpen: boolean) {
    setOpen(nextOpen)
    if (!nextOpen && run) stopTour()
  }

  return (
    <AppLayout
      title={t('page.title')}
      description={t('page.description')}
    >
      <JoyrideWrapper
        steps={steps}
        run={run}
        stepIndex={stepIndex}
        tourKey={tourKey}
        onEvent={handleJoyrideCallback}
      />
      <TourFab onClick={startTour} />

      <PageHeaderAction>
        <ExportMenu
          path="/purchase-proposals/export"
          params={{ filter: { where }, ...brokerParams }}
        />
      </PageHeaderAction>

      <ListToolbar
        search={search}
        onSearchChange={onSearchChange}
        searchPlaceholder={t('page.searchPlaceholder')}
        onNewClick={openNew}
        newLabel={t('page.newLabel')}
        newIcon={FilePlus2Icon}
        searchWrapperId="proposte-search-filter"
        newButtonId="proposte-new-btn"
        filters={<ProposalFilters filters={filters} onChange={setFilters} />}
      />

      <ProposalTable proposals={proposals} isLoading={isLoading} onEdit={openEdit} />

      <TablePagination
        page={page}
        pageSize={pageSize}
        totalItems={totalItems}
        onPageChange={setPage}
      />

      <ProposalFormModal open={open} onOpenChange={handleModalOpenChange} proposal={editing} />
    </AppLayout>
  )
}

export default Proposte
