import { ACTION_COLORS } from '@/shared/lib/actionColors'
import { Link } from 'react-router'
import type { TFunction } from 'i18next'
import { PencilIcon, Trash2Icon } from 'lucide-react'
import { Button } from '@/components/ui/display/button'
import { Badge } from '@/components/ui/display/badge'
import type { DataTableColumn } from '@/components/list/DataTable'
import { CRM_BASE_PATH } from '@/shared/lib/crmBasePath'
import type { PropertyWithRelations } from '@/api/generated/models'
import { getStatusOptions } from '@/pages/crm/Imoveis/schemas/propertySchema'
import { getPropertyStatusColor } from '@/pages/crm/Imoveis/schemas/propertyStatusColors'
import { formatAmount } from '@/shared/utils/format/formatAmount'
import { getOptionLabel } from '@/shared/utils/convert/getOptionLabel'
import PropertyShareButton from '@/pages/crm/Imoveis/components/list/PropertyShareButton'
import { formatDateTime } from '@/shared/utils/format/formatDate'
import LastChangeCell from '@/components/list/LastChangeCell'
import PropertyCodeCell from '@/pages/crm/Imoveis/components/list/PropertyTable/components/PropertyTableColumns/components/PropertyCodeCell'
import BrokerChip from '@/components/fields/BrokerChip'
import { getAddressCityName } from '@/shared/constants/domain/cities'

function formatPropertySize(property: PropertyWithRelations, t: TFunction<'imoveis'>): string {
  const parts: string[] = []
  if (property.areaSqm) parts.push(t('table.size.area', { value: Number(property.areaSqm) }))
  if (property.bedrooms) parts.push(t('table.size.bedrooms', { count: property.bedrooms }))
  if (property.bathrooms) parts.push(t('table.size.bathrooms', { count: property.bathrooms }))

  return parts.length > 0 ? parts.join(' · ') : '—'
}

type BuildPropertyTableColumnsProps = {
  t: TFunction<'imoveis'>
  onDelete: (property: PropertyWithRelations) => void
}

function buildActionsColumn({
  t,
  onDelete,
}: BuildPropertyTableColumnsProps): DataTableColumn<PropertyWithRelations> {
  return {
    header: t('table.columns.actions'),
    headerClassName: 'w-32 text-right',
    cellClassName: 'text-right',
    isActions: true,
    cell: (property) => (
      <>
        <PropertyShareButton property={property} variant="ghost" />
        <Button
          variant="ghost"
          size="icon-sm"
          nativeButton={false}
          render={<Link to={`${CRM_BASE_PATH}/proprieta/${property.id}`} />}
        >
          <PencilIcon className="size-4" color={ACTION_COLORS.edit} />
        </Button>
        <Button variant="ghost" size="icon-sm" onClick={() => onDelete(property)}>
          <Trash2Icon className="size-4" color={ACTION_COLORS.delete} />
        </Button>
      </>
    ),
  }
}

export function buildPropertyTableColumns({
  t,
  onDelete,
}: BuildPropertyTableColumnsProps): DataTableColumn<PropertyWithRelations>[] {
  return [
    { header: t('table.columns.code'), cell: (property) => <PropertyCodeCell property={property} t={t} /> },
    { header: t('table.columns.title'), cell: (property) => property.title },
    { header: t('table.columns.category'), cell: (property) => property.category?.name ?? '—' },
    { header: t('table.columns.city'), cell: (property) => getAddressCityName(property.address) || '—' },
    { header: t('table.columns.size'), cell: (property) => formatPropertySize(property, t) },
    { header: t('table.columns.owner'), cell: (property) => property.owner?.name ?? '—' },
    { header: t('table.columns.broker'), cell: (property) => <BrokerChip broker={property.responsibleBroker} /> },
    { header: t('table.columns.price'), cell: (property) => formatAmount(property.salePrice ?? property.rentPrice) },
    {
      header: t('table.columns.status'),
      cell: (property) => (
        <Badge className={getPropertyStatusColor(property.status).badge}>
          {getOptionLabel(getStatusOptions(t), property.status)}
        </Badge>
      ),
    },
    { header: t('table.columns.registeredAt'), cell: (property) => formatDateTime(property.createdAt) },
    { header: t('table.columns.updatedAt'), cell: (property) => <LastChangeCell record={property} /> },
    buildActionsColumn({ t, onDelete }),
  ]
}
