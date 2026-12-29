import { useTranslation } from 'react-i18next'
import { TagsIcon } from 'lucide-react'
import ListToolbar from '@/components/list/ListToolbar'
import TablePagination from '@/components/list/TablePagination'
import JoyrideWrapper from '@/components/feedback/JoyrideWrapper'
import TourFab from '@/components/feedback/TourFab'
import type { PropertyCategory } from '@/api/generated/models'
import { useCategoryList } from '@/pages/Amministrazione/Categorie/hooks/useCategoryList'
import { useEditModalState } from '@/shared/hooks/ui/useEditModalState'
import {
  useCategorieTour,
  MODAL_TOUR_START_STEP,
} from '@/pages/Amministrazione/Categorie/hooks/useCategorieTour'
import { useTourModalSync } from '@/shared/hooks/tour/useTourModalSync'
import CategoryTable from '@/pages/Amministrazione/Categorie/components/CategoryTable'
import CategorySummary from '@/pages/Amministrazione/Categorie/components/CategorySummary'
import CategoryFormModal from '@/pages/Amministrazione/Categorie/components/CategoryFormModal'

function Categorie() {
  const { t } = useTranslation('amministrazione')
  const { categories, isLoading, totalItems, pageSize, page, setPage, search, onSearchChange } =
    useCategoryList()
  const { open, setOpen, editing, openNew, openEdit } = useEditModalState<PropertyCategory>()
  const { run, stepIndex, tourKey, steps, handleJoyrideCallback, startTour, stopTour } =
    useCategorieTour()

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
    <div>
      <JoyrideWrapper
        steps={steps}
        run={run}
        stepIndex={stepIndex}
        tourKey={tourKey}
        onEvent={handleJoyrideCallback}
      />
      <TourFab onClick={startTour} />

      <ListToolbar
        search={search}
        onSearchChange={onSearchChange}
        searchPlaceholder={t('categorie.searchPlaceholder')}
        onNewClick={openNew}
        newLabel={t('categorie.newLabel')}
        newIcon={TagsIcon}
        searchWrapperId="categorie-search-filter"
        newButtonId="categorie-new-btn"
      />

      <CategorySummary />

      <CategoryTable categories={categories} isLoading={isLoading} onEdit={openEdit} />

      <TablePagination
        page={page}
        pageSize={pageSize}
        totalItems={totalItems}
        onPageChange={setPage}
      />

      <CategoryFormModal open={open} onOpenChange={handleModalOpenChange} category={editing} />
    </div>
  )
}

export default Categorie
