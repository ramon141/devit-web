import { useTranslation } from 'react-i18next'
import { Checkbox } from '@/components/ui/form/checkbox'
import DataTable, { type DataTableColumn } from '@/components/list/DataTable'
import type { RentalContractWithRelations } from '@/api/generated/models'
import { formatAmount } from '@/shared/utils/format/formatAmount'
import { formatDate } from '@/shared/utils/format/formatDate'
import { calculateNewAmount } from '@/pages/Operazioni/Locazioni/Adeguamenti/utils/calculateNewAmount'

type EligibleContractsTableProps = {
  contracts: RentalContractWithRelations[]
  isLoading: boolean
  selectedIds: string[]
  adjustedAt: Map<string, string | undefined>
  previewPercent: number | null
  allSelected: boolean
  onToggleAll: () => void
  onToggle: (id: string) => void
}

function EligibleContractsTable({
  contracts,
  isLoading,
  selectedIds,
  adjustedAt,
  previewPercent,
  allSelected,
  onToggleAll,
  onToggle,
}: EligibleContractsTableProps) {
  const { t } = useTranslation('operazioni')

  const columns: DataTableColumn<RentalContractWithRelations>[] = [
    {
      header: '',
      cell: (contract) => (
        <Checkbox
          checked={!!contract.id && selectedIds.includes(contract.id)}
          onCheckedChange={() => contract.id && onToggle(contract.id)}
          disabled={!contract.id || adjustedAt.has(contract.id)}
        />
      ),
    },
    {
      header: t('locazioni.adeguamenti.eligibleTable.numero'),
      cell: (contract) => <span className="font-medium">{contract.number}</span>,
    },
    {
      header: t('locazioni.adeguamenti.eligibleTable.immobile'),
      cell: (contract) => contract.property?.code ?? '—',
    },
    {
      header: t('locazioni.adeguamenti.eligibleTable.inquilino'),
      cell: (contract) => contract.tenant?.name ?? '—',
    },
    {
      header: t('locazioni.adeguamenti.eligibleTable.proprietario'),
      cell: (contract) => contract.owner?.name ?? '—',
    },
    {
      header: t('locazioni.adeguamenti.eligibleTable.affittoAttuale'),
      cell: (contract) => formatAmount(contract.rentAmount),
    },
    {
      header: t('locazioni.adeguamenti.eligibleTable.nuovoAffitto'),
      cell: (contract) => {
        if (contract.id && adjustedAt.has(contract.id)) {
          return (
            <span className="text-muted-foreground">
              {t('locazioni.adeguamenti.eligibleTable.alreadyAdjusted', {
                date: formatDate(adjustedAt.get(contract.id)),
              })}
            </span>
          )
        }

        if (previewPercent === null) return '—'

        return (
          <span className="font-semibold">
            {formatAmount(calculateNewAmount(Number(contract.rentAmount), previewPercent))}
          </span>
        )
      },
    },
  ]

  return (
    <div id="adeguamenti-eligible-table">
      <label className="mb-2 flex w-fit cursor-pointer items-center gap-2 text-sm">
        <Checkbox checked={allSelected} onCheckedChange={onToggleAll} />
        {t('locazioni.adeguamenti.eligibleTable.selectAll')}
      </label>

      <DataTable
        columns={columns}
        data={contracts}
        keyExtractor={(contract) => contract.id ?? ''}
        isLoading={isLoading}
        emptyMessage={t('locazioni.adeguamenti.eligibleTable.emptyMessage')}
      />
    </div>
  )
}

export default EligibleContractsTable
