import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import ConfirmPopup from '@/components/feedback/ConfirmPopup'
import DataTable from '@/components/list/DataTable'
import type { PersonWithRelations } from '@/api/generated/models'
import { useDeletePerson } from '@/pages/crm/Clientes/hooks/useDeletePerson'
import PersonFeedbackModal from '@/pages/crm/Clientes/components/PersonFeedbackModal'
import PersonPropertiesModal from '@/pages/crm/Clientes/components/PersonPropertiesModal'
import { buildPersonTableColumns } from '@/pages/crm/Clientes/components/PersonTable/components/PersonTableColumns'

type PersonTableProps = {
  people: PersonWithRelations[]
  isLoading: boolean
  onEdit: (person: PersonWithRelations) => void
}

function PersonTable({ people, isLoading, onEdit }: PersonTableProps) {
  const { t } = useTranslation('clientes')
  const [deleteTarget, setDeleteTarget] = useState<PersonWithRelations | null>(null)
  const [feedbackTarget, setFeedbackTarget] = useState<PersonWithRelations | null>(null)
  const [propertiesTarget, setPropertiesTarget] = useState<PersonWithRelations | null>(null)
  const { handleDelete } = useDeletePerson()

  function confirmDelete() {
    if (deleteTarget?.id) handleDelete(deleteTarget.id)
    setDeleteTarget(null)
  }

  const columns = buildPersonTableColumns({
    t,
    handlers: {
      onEdit,
      onDelete: setDeleteTarget,
      onViewFeedback: setFeedbackTarget,
      onViewProperties: setPropertiesTarget,
    },
  })

  return (
    <>
      <div id="clienti-table">
        <DataTable
          columns={columns}
          data={people}
          keyExtractor={(person) => person.id ?? ''}
          isLoading={isLoading}
          emptyMessage={t('personTable.emptyMessage')}
        />
      </div>

      <PersonFeedbackModal
        person={feedbackTarget}
        onOpenChange={(open) => !open && setFeedbackTarget(null)}
      />

      <PersonPropertiesModal
        person={propertiesTarget}
        onOpenChange={(open) => !open && setPropertiesTarget(null)}
      />

      <ConfirmPopup
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title={t('personTable.deleteTitle')}
        description={t('personTable.deleteDescription', { name: deleteTarget?.name })}
        variant="destructive"
        confirmLabel={t('personTable.deleteConfirm')}
        onConfirm={confirmDelete}
      />
    </>
  )
}

export default PersonTable
