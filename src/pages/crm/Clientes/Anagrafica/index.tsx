import { useTranslation } from 'react-i18next'
import { UserPlusIcon } from 'lucide-react'
import ListToolbar from '@/components/list/ListToolbar'
import ExportMenu from '@/components/list/ExportMenu'
import PageHeaderAction from '@/components/layout/page/PageHeaderAction'
import SelectField from '@/components/fields/SelectField'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import TablePagination from '@/components/list/TablePagination'
import JoyrideWrapper from '@/components/feedback/JoyrideWrapper'
import TourFab from '@/components/feedback/TourFab'
import type { PersonWithRelations } from '@/api/generated/models'
import { usePersonList } from '@/pages/crm/Clientes/hooks/usePersonList'
import { getPersonRoleOptions } from '@/pages/crm/Clientes/schemas/personSchema'
import { getRecordOrderOptions } from '@/shared/utils/record/recordOrderOptions'
import { useEditModalState } from '@/shared/hooks/ui/useEditModalState'
import { useClientiTour, MODAL_TOUR_START_STEP } from '@/pages/crm/Clientes/hooks/useClientiTour'
import { useTourModalSync } from '@/shared/hooks/tour/useTourModalSync'
import PersonTable from '@/pages/crm/Clientes/components/PersonTable'
import PersonFormModal from '@/pages/crm/Clientes/components/PersonFormModal'

function Anagrafica() {
  const { t } = useTranslation('clientes')
  const { t: tCommon } = useTranslation('common')
  const {
    people,
    where,
    isLoading,
    totalItems,
    pageSize,
    page,
    setPage,
    search,
    onSearchChange,
    roleFilter,
    setRoleFilter,
    orderBy,
    setOrderBy,
  } = usePersonList()
  const { open, setOpen, editing, openNew, openEdit } = useEditModalState<PersonWithRelations>()
  const { run, stepIndex, tourKey, steps, handleJoyrideCallback, startTour, stopTour } =
    useClientiTour()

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

      <PageHeaderAction>
        <ExportMenu
          path="/people/export"
          params={{ filter: { where } }}
        />
      </PageHeaderAction>

      <ListToolbar
        search={search}
        onSearchChange={onSearchChange}
        searchPlaceholder={t('anagrafica.searchPlaceholder')}
        onNewClick={openNew}
        newLabel={t('anagrafica.newLabel')}
        newIcon={UserPlusIcon}
        searchWrapperId="clienti-search-filter"
        newButtonId="clienti-new-btn"
        filters={
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <div className="w-full sm:w-48">
              <FormFieldWrapper id="clienti-role-filter" label={t('anagrafica.roleFilterLabel')}>
                <SelectField
                  value={roleFilter}
                  onValueChange={setRoleFilter}
                  options={getPersonRoleOptions(t)}
                  placeholder={t('anagrafica.roleFilterAll')}
                />
              </FormFieldWrapper>
            </div>

            <div className="w-full sm:w-56">
              <FormFieldWrapper id="clienti-order-filter" label={tCommon('recordOrderBy.label')}>
                <SelectField
                  value={orderBy}
                  onValueChange={setOrderBy}
                  options={getRecordOrderOptions(tCommon)}
                  clearable={false}
                />
              </FormFieldWrapper>
            </div>
          </div>
        }
      />

      <PersonTable people={people} isLoading={isLoading} onEdit={openEdit} />

      <TablePagination
        page={page}
        pageSize={pageSize}
        totalItems={totalItems}
        onPageChange={setPage}
      />

      <PersonFormModal open={open} onOpenChange={handleModalOpenChange} person={editing} />
    </div>
  )
}

export default Anagrafica
