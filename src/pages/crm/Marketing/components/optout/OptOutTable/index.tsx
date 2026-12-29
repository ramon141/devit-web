import { ACTION_COLORS } from '@/shared/lib/actionColors'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Trash2Icon } from 'lucide-react'
import { Button } from '@/components/ui/display/button'
import ConfirmPopup from '@/components/feedback/ConfirmPopup'
import DataTable, { type DataTableColumn } from '@/components/list/DataTable'
import type { CommunicationOptOutWithRelations } from '@/api/generated/models'
import { formatDateTime } from '@/shared/utils/format/formatDate'
import ChannelBadge from '@/pages/crm/Marketing/components/ChannelBadge'
import PersonCell from '@/pages/crm/Marketing/components/optout/PersonCell'
import { useOptOutActions } from '@/pages/crm/Marketing/hooks/optout/useOptOutActions'

type OptOutTableProps = {
  optOuts: CommunicationOptOutWithRelations[]
  isLoading: boolean
}

function OptOutTable({ optOuts, isLoading }: OptOutTableProps) {
  const { t } = useTranslation('marketing')
  const { handleDelete } = useOptOutActions()
  const [deleteTarget, setDeleteTarget] = useState<CommunicationOptOutWithRelations | null>(null)

  function confirmDelete() {
    if (deleteTarget?.id) handleDelete(deleteTarget.id)
    setDeleteTarget(null)
  }

  const columns: DataTableColumn<CommunicationOptOutWithRelations>[] = [
    {
      header: t('optOutTable.person'),
      cell: (row) => <PersonCell name={row.person?.name} />,
    },
    {
      header: t('optOutTable.channel'),
      cell: (row) => <ChannelBadge channel={row.channel} />,
    },
    { header: t('optOutTable.reason'), cell: (row) => row.reason ?? '—' },
    { header: t('optOutTable.date'), cell: (row) => formatDateTime(row.createdAt) },
    {
      header: t('optOutTable.actions'),
      headerClassName: 'w-16 text-right',
      cellClassName: 'text-right',
      isActions: true,
      cell: (row) => (
        <Button variant="ghost" size="icon-sm" onClick={() => setDeleteTarget(row)}>
          <Trash2Icon className="size-4" color={ACTION_COLORS.delete} />
        </Button>
      ),
    },
  ]

  return (
    <>
      <DataTable
        columns={columns}
        data={optOuts}
        keyExtractor={(row) => row.id ?? ''}
        isLoading={isLoading}
        emptyMessage={t('optOutTable.empty')}
      />

      <ConfirmPopup
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title={t('optOutTable.deleteTitle')}
        description={t('optOutTable.deleteDescription', { name: deleteTarget?.person?.name })}
        variant="destructive"
        confirmLabel={t('optOutTable.deleteConfirm')}
        onConfirm={confirmDelete}
      />
    </>
  )
}

export default OptOutTable
