import { StatusBadge } from '@/components/ui/display/status-badge'
import type { TFunction } from 'i18next'
import type { DataTableColumn } from '@/components/list/DataTable'
import type {
  RentalContractOwnerWithRelations,
  RentalContractTenantWithRelations,
  RentalContractWithRelations,
} from '@/api/generated/models'
import { getRentalSituationOptions } from '@/pages/Operazioni/Locazioni/schemas/rentalContractSchema'
import { formatAmount } from '@/shared/utils/format/formatAmount'
import { buildRecordDateColumns } from '@/components/list/recordDateColumns'
import { formatDate } from '@/shared/utils/format/formatDate'
import { getOptionLabel } from '@/shared/utils/convert/getOptionLabel'
import RentalTableActions from '@/pages/Operazioni/Locazioni/components/RentalTable/components/RentalTableColumns/components/RentalTableActions'
import { PropertyBrokerChip } from '@/components/fields/BrokerChip'

function partyNames(
  parties: {person?: {name?: string}}[] | undefined,
  fallback?: {name?: string},
): string {
  if (parties?.length) return parties.map((party) => party.person?.name ?? '—').join(', ')
  return fallback?.name ?? '—'
}

type BuildRentalTableColumnsProps = {
  onEdit: (contract: RentalContractWithRelations) => void
  onRenew: (contract: RentalContractWithRelations) => void
  onTerminate: (contract: RentalContractWithRelations) => void
  onDelete: (contract: RentalContractWithRelations) => void
}

export function buildRentalTableColumns(
  props: BuildRentalTableColumnsProps,
  t: TFunction
): DataTableColumn<RentalContractWithRelations>[] {
  const situationOptions = getRentalSituationOptions(t)

  return [
    {
      header: t('operazioni:locazioni.tableColumns.numero'),
      cell: (contract) => <span className="font-medium">{contract.number}</span>,
    },
    {
      header: t('operazioni:locazioni.tableColumns.immobile'),
      cell: (contract) => contract.property?.code ?? '—',
    },
    {
      header: t('operazioni:locazioni.tableColumns.proprietario'),
      cell: (contract) =>
        partyNames(
          contract.rentalContractOwners as RentalContractOwnerWithRelations[] | undefined,
          contract.owner,
        ),
    },
    {
      header: t('operazioni:locazioni.tableColumns.inquilino'),
      cell: (contract) =>
        partyNames(
          contract.rentalContractTenants as RentalContractTenantWithRelations[] | undefined,
          contract.tenant,
        ),
    },
    {
      header: t('operazioni:locazioni.tableColumns.broker'),
      cell: (contract) => <PropertyBrokerChip property={contract.property} />,
    },
    {
      header: t('operazioni:locazioni.tableColumns.affitto'),
      cell: (contract) => formatAmount(contract.rentAmount),
    },
    {
      header: t('operazioni:locazioni.tableColumns.dataStipula'),
      cell: (contract) => formatDate(contract.stipulaDate),
    },
    {
      header: t('operazioni:locazioni.tableColumns.inizio'),
      cell: (contract) => formatDate(contract.startDate),
    },
    {
      header: t('operazioni:locazioni.tableColumns.al'),
      cell: (contract) => formatDate(contract.endDate),
    },
    {
      header: t('operazioni:locazioni.tableColumns.situazione'),
      cell: (contract) => (
        <StatusBadge value={contract.situation}>{getOptionLabel(situationOptions, contract.situation)}</StatusBadge>
      ),
    },
    {
      header: t('operazioni:locazioni.tableColumns.inCorso'),
      cell: (contract) =>
        contract.situation === 'active' ? (
          <StatusBadge value="active">{t('operazioni:locazioni.tableColumns.inCorsoYes')}</StatusBadge>
        ) : (
          '—'
        ),
    },
    ...buildRecordDateColumns<RentalContractWithRelations>(t),
    {
      header: t('operazioni:locazioni.tableColumns.note'),
      cell: (contract) => (
        <span className="block max-w-40 truncate" title={contract.notes ?? undefined}>
          {contract.notes ?? '—'}
        </span>
      ),
    },
    {
      header: t('operazioni:locazioni.tableColumns.azioni'),
      headerClassName: 'w-24 text-right',
      cellClassName: 'text-right',
      isActions: true,
      cell: (contract) => <RentalTableActions contract={contract} t={t} {...props} />,
    },
  ]
}
