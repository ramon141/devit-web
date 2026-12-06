import { StatusBadge } from '@/components/ui/display/status-badge'
import type { TFunction } from 'i18next'
import type { DataTableColumn } from '@/components/list/DataTable'
import type { SaleWithRelations } from '@/api/generated/models'
import { getSaleStatusOptions } from '@/pages/Operazioni/Vendite/schemas/saleSchema'
import { formatAmount } from '@/shared/utils/format/formatAmount'
import { buildRecordDateColumns } from '@/components/list/recordDateColumns'
import { formatDate } from '@/shared/utils/format/formatDate'
import { getOptionLabel } from '@/shared/utils/convert/getOptionLabel'
import SaleTableActions from '@/pages/Operazioni/Vendite/components/SaleTable/components/SaleTableColumns/components/SaleTableActions'
import { PropertyBrokerChip } from '@/components/fields/BrokerChip'

type BuildSaleTableColumnsProps = {
  onEdit: (sale: SaleWithRelations) => void
  onDelete: (sale: SaleWithRelations) => void
}

export function buildSaleTableColumns(
  { onEdit, onDelete }: BuildSaleTableColumnsProps,
  t: TFunction
): DataTableColumn<SaleWithRelations>[] {
  const statusOptions = getSaleStatusOptions(t)

  function formatParties(primaryName: string | undefined, totalCount: number | undefined) {
    if (!primaryName) return '—'

    const extra = (totalCount ?? 1) - 1
    return extra > 0 ? `${primaryName} ${t('operazioni:vendite.tableColumns.plusOthers', { count: extra })}` : primaryName
  }

  return [
    {
      header: t('operazioni:vendite.tableColumns.numero'),
      cell: (sale) => <span className="font-medium">{sale.number}</span>,
    },
    {
      header: t('operazioni:vendite.tableColumns.immobile'),
      cell: (sale) => sale.property?.code ?? '—',
    },
    {
      header: t('operazioni:vendite.tableColumns.venditore'),
      cell: (sale) => formatParties(sale.seller?.name, sale.saleSellers?.length),
    },
    {
      header: t('operazioni:vendite.tableColumns.acquirente'),
      cell: (sale) => formatParties(sale.buyer?.name, sale.saleBuyers?.length),
    },
    {
      header: t('operazioni:vendite.tableColumns.valore'),
      cell: (sale) => formatAmount(sale.finalAmount),
    },
    {
      header: t('operazioni:vendite.tableColumns.data'),
      cell: (sale) => formatDate(sale.saleDate),
    },
    {
      header: t('operazioni:vendite.tableColumns.rogito'),
      cell: (sale) => (sale.deedDate ? formatDate(sale.deedDate) : '—'),
    },
    {
      header: t('operazioni:vendite.tableColumns.broker'),
      cell: (sale) => <PropertyBrokerChip property={sale.property} />,
    },
    {
      header: t('operazioni:vendite.tableColumns.stato'),
      cell: (sale) => <StatusBadge value={sale.status}>{getOptionLabel(statusOptions, sale.status)}</StatusBadge>,
    },
    ...buildRecordDateColumns<SaleWithRelations>(t),
    {
      header: t('operazioni:vendite.tableColumns.note'),
      cellClassName: 'max-w-40 truncate',
      cell: (sale) => sale.notes ?? '—',
    },
    {
      header: t('operazioni:vendite.tableColumns.azioni'),
      headerClassName: 'w-24 text-right',
      cellClassName: 'text-right',
      isActions: true,
      cell: (sale) => <SaleTableActions sale={sale} onEdit={onEdit} onDelete={onDelete} t={t} />,
    },
  ]
}
