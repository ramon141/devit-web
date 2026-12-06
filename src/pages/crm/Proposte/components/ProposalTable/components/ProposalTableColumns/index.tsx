import { StatusBadge } from '@/components/ui/display/status-badge'
import type { TFunction } from 'i18next'
import type { DataTableColumn } from '@/components/list/DataTable'
import type { PurchaseProposalWithRelations } from '@/api/generated/models'
import { getProposalStatusOptions } from '@/pages/crm/Proposte/schemas/proposalSchema'
import { formatAmount } from '@/shared/utils/format/formatAmount'
import { formatDate } from '@/shared/utils/format/formatDate'
import { buildRecordDateColumns } from '@/components/list/recordDateColumns'
import { getOptionLabel } from '@/shared/utils/convert/getOptionLabel'
import ProposalTableActions from '@/pages/crm/Proposte/components/ProposalTable/components/ProposalTableColumns/components/ProposalTableActions'
import { PropertyBrokerChip } from '@/components/fields/BrokerChip'

type BuildProposalTableColumnsProps = {
  t: TFunction<'proposte'>
  onEdit: (proposal: PurchaseProposalWithRelations) => void
  onDelete: (proposal: PurchaseProposalWithRelations) => void
  onConvert: (proposal: PurchaseProposalWithRelations) => void
}

export function buildProposalTableColumns({
  t,
  onEdit,
  onDelete,
  onConvert,
}: BuildProposalTableColumnsProps): DataTableColumn<PurchaseProposalWithRelations>[] {
  const statusOptions = getProposalStatusOptions(t)

  return [
    {
      header: t('tableColumns.number'),
      cell: (proposal) => <span className="font-medium">{proposal.number}</span>,
    },
    { header: t('tableColumns.property'), cell: (proposal) => proposal.property?.code ?? '—' },
    { header: t('tableColumns.buyer'), cell: (proposal) => proposal.buyer?.name ?? '—' },
    { header: t('tableColumns.amount'), cell: (proposal) => formatAmount(proposal.proposalAmount) },
    { header: t('tableColumns.date'), cell: (proposal) => formatDate(proposal.proposalDate) },
    {
      header: t('tableColumns.status'),
      cell: (proposal) => (
        <StatusBadge value={proposal.status}>{getOptionLabel(statusOptions, proposal.status)}</StatusBadge>
      ),
    },
    {
      header: t('tableColumns.financed'),
      cell: (proposal) => (
        <StatusBadge value={proposal.financed ? 'yes' : 'no'}>
          {proposal.financed ? t('tableColumns.financedYes') : t('tableColumns.financedNo')}
        </StatusBadge>
      ),
    },
    {
      header: t('tableColumns.broker'),
      cell: (proposal) => <PropertyBrokerChip property={proposal.property} />,
    },
    { header: t('tableColumns.createdBy'), cell: (proposal) => proposal.createdBy?.fullName ?? '—' },
    ...buildRecordDateColumns<PurchaseProposalWithRelations>(t),
    {
      header: t('tableColumns.notes'),
      cell: (proposal) => (
        <span className="line-clamp-1 max-w-40 text-muted-foreground">{proposal.notes ?? '—'}</span>
      ),
    },
    {
      header: t('tableColumns.actions'),
      headerClassName: 'w-24 text-right',
      cellClassName: 'text-right',
      isActions: true,
      cell: (proposal) => (
        <ProposalTableActions
          proposal={proposal}
          onEdit={onEdit}
          onDelete={onDelete}
          onConvert={onConvert}
          convertLabel={t('convert.action')}
        />
      ),
    },
  ]
}
