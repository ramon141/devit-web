import { StatusBadge } from '@/components/ui/display/status-badge'
import { ACTION_COLORS } from '@/shared/lib/actionColors'
import { PencilIcon, Trash2Icon } from 'lucide-react'
import { Link } from 'react-router'
import type { TFunction } from 'i18next'
import { Button } from '@/components/ui/display/button'
import type { DataTableColumn } from '@/components/list/DataTable'
import type { ClientFeedbackWithRelations } from '@/api/generated/models'
import { getFeedbackTypeOptions } from '@/pages/crm/Clientes/Feedback/schemas/feedbackSchema'
import { CRM_BASE_PATH } from '@/shared/lib/crmBasePath'
import { formatDateTime } from '@/shared/utils/format/formatDate'
import { getOptionLabel } from '@/shared/utils/convert/getOptionLabel'
import BrokerChip from '@/components/fields/BrokerChip'

type BuildFeedbackTableColumnsProps = {
  t: TFunction<'clientes'>
  // Na ficha do cliente a coluna "Cliente" é redundante
  showPerson: boolean
  onEdit: (feedback: ClientFeedbackWithRelations) => void
  onDelete: (feedback: ClientFeedbackWithRelations) => void
}

export function buildFeedbackTableColumns({
  t,
  showPerson,
  onEdit,
  onDelete,
}: BuildFeedbackTableColumnsProps): DataTableColumn<ClientFeedbackWithRelations>[] {
  const typeOptions = getFeedbackTypeOptions(t)

  const personColumn: DataTableColumn<ClientFeedbackWithRelations> = {
    header: t('feedbackTableColumns.person'),
    cell: (feedback) =>
      feedback.person ? (
        <Link
          className="font-medium hover:underline"
          to={`${CRM_BASE_PATH}/clienti/${feedback.personId}`}
        >
          {feedback.person.name}
        </Link>
      ) : (
        '—'
      ),
  }

  return [
    {
      header: t('feedbackTableColumns.date'),
      cell: (feedback) => formatDateTime(feedback.createdAt),
    },
    ...(showPerson ? [personColumn] : []),
    {
      header: t('feedbackTableColumns.type'),
      cell: (feedback) => (
        <StatusBadge value={feedback.type}>{getOptionLabel(typeOptions, feedback.type)}</StatusBadge>
      ),
    },
    {
      header: t('feedbackTableColumns.property'),
      cell: (feedback) =>
        feedback.property ? `${feedback.property.code} · ${feedback.property.title}` : '—',
    },
    {
      header: t('feedbackTableColumns.content'),
      cellClassName: 'max-w-md whitespace-pre-wrap break-words',
      cell: (feedback) => feedback.content,
    },
    {
      header: t('feedbackTableColumns.createdBy'),
      cell: (feedback) => <BrokerChip broker={feedback.createdBy} />,
    },
    {
      header: t('feedbackTableColumns.actions'),
      headerClassName: 'w-24 text-right',
      cellClassName: 'text-right',
      isActions: true,
      cell: (feedback) => (
        <>
          <Button variant="ghost" size="icon-sm" onClick={() => onEdit(feedback)}>
            <PencilIcon className="size-4" color={ACTION_COLORS.edit} />
          </Button>
          <Button variant="ghost" size="icon-sm" onClick={() => onDelete(feedback)}>
            <Trash2Icon className="size-4" color={ACTION_COLORS.delete} />
          </Button>
        </>
      ),
    },
  ]
}
