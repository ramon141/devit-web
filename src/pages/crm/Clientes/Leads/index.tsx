import { useCallback, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { TargetIcon } from 'lucide-react'
import { DndContext, DragOverlay } from '@dnd-kit/core'
import ListHeader from '@/components/list/ListHeader'
import NewRecordButton from '@/components/list/NewRecordButton'
import ConfirmPopup from '@/components/feedback/ConfirmPopup'
import JoyrideWrapper from '@/components/feedback/JoyrideWrapper'
import TourFab from '@/components/feedback/TourFab'
import type { LeadWithRelations } from '@/api/generated/models'
import { useLeadBoard } from '@/pages/crm/Clientes/Leads/hooks/useLeadBoard'
import { useDeleteLead } from '@/pages/crm/Clientes/Leads/hooks/form/useDeleteLead'
import { useLeadDndAccessibility } from '@/pages/crm/Clientes/Leads/hooks/useLeadDndAccessibility'
import { useKanbanDragDrop } from '@/pages/crm/Clientes/Leads/hooks/useKanbanDragDrop'
import { useLeadsTour, MODAL_TOUR_START_STEP } from '@/pages/crm/Clientes/Leads/hooks/useLeadsTour'
import { useTourModalSync } from '@/shared/hooks/tour/useTourModalSync'
import { useOpenLeadFromQuery } from '@/pages/crm/Clientes/Leads/hooks/useOpenLeadFromQuery'
import LeadColumn from '@/pages/crm/Clientes/Leads/components/LeadColumn'
import LeadCard from '@/pages/crm/Clientes/Leads/components/LeadCard'
import LeadFormModal from '@/pages/crm/Clientes/Leads/components/form/LeadFormModal'
import LeadFilters from '@/pages/crm/Clientes/Leads/components/LeadFilters'

function Leads() {
  const { t } = useTranslation('clientes')
  const { columns, leads, filters, setFilters } = useLeadBoard()
  const { handleDelete } = useDeleteLead()
  const { sensors, activeLead, handleDragStart, handleDragEnd } = useKanbanDragDrop({ leads })
  const [formOpen, setFormOpen] = useState(false)
  const [editingLead, setEditingLead] = useState<LeadWithRelations | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<LeadWithRelations | null>(null)
  const { run, stepIndex, tourKey, steps, handleJoyrideCallback, startTour, stopTour } =
    useLeadsTour()

  const dndAccessibility = useLeadDndAccessibility(columns)

  function handleNew() {
    setEditingLead(null)
    setFormOpen(true)
  }

  const handleEdit = useCallback((lead: LeadWithRelations) => {
    setEditingLead(lead)
    setFormOpen(true)
  }, [])

  useOpenLeadFromQuery(leads, handleEdit)

  function confirmDelete() {
    if (deleteTarget?.id) handleDelete(deleteTarget.id)
    setDeleteTarget(null)
  }

  useTourModalSync({
    run,
    stepIndex,
    modalStartStep: MODAL_TOUR_START_STEP,
    isOpen: formOpen,
    openModal: handleNew,
    closeModal: () => setFormOpen(false),
    steps,
  })

  function handleModalOpenChange(nextOpen: boolean) {
    setFormOpen(nextOpen)
    if (!nextOpen && run) stopTour()
  }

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
        search={filters.search}
        onSearchChange={(search) => setFilters({ ...filters, search })}
        searchPlaceholder={t('leads.filters.searchPlaceholder')}
        searchWrapperId="leads-search-filter"
        actions={
          <NewRecordButton id="leads-new-btn" label={t('leads.newButton')} icon={TargetIcon} onClick={handleNew} />
        }
        filters={<LeadFilters filters={filters} onChange={setFilters} />}
      />

      <DndContext
        accessibility={dndAccessibility}
        sensors={sensors} onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        {/* ponytail: altura fixa para o header sticky funcionar; ajustar 16rem se o topo da página mudar */}
        <div id="leads-board" className="h-[calc(100dvh-16rem)] overflow-auto pb-2">
          {/* wrapper com altura do conteúdo: colunas esticam até a mais alta */}
          <div className="flex min-h-full w-max gap-3">
            {columns.map((column) => (
              <LeadColumn
                key={column.status}
                status={column.status}
                label={column.label}
                leads={column.leads}
                onEdit={handleEdit}
                onDelete={setDeleteTarget}
              />
            ))}
          </div>
        </div>

        <DragOverlay>
          {activeLead && (
            <LeadCard lead={activeLead} onEdit={() => {}} onDelete={() => {}} isOverlay />
          )}
        </DragOverlay>
      </DndContext>

      <LeadFormModal open={formOpen} onOpenChange={handleModalOpenChange} lead={editingLead} />

      <ConfirmPopup
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title={t('leads.deleteTitle')}
        description={t('leads.deleteDescription', { name: deleteTarget?.name })}
        variant="destructive"
        confirmLabel={t('leads.deleteConfirm')}
        onConfirm={confirmDelete}
      />
    </div>
  )
}

export default Leads
