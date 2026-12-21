import { StatusBadge } from '@/components/ui/display/status-badge'
import { ACTION_COLORS } from '@/shared/lib/actionColors'
import { PencilIcon, Trash2Icon } from 'lucide-react'
import { Button } from '@/components/ui/display/button'
import type { DataTableColumn } from '@/components/list/DataTable'
import type { ZoneWithRelations } from '@/api/generated/models'
import i18n from '@/i18n'

type BuildZoneTableColumnsProps = {
  onEdit: (zone: ZoneWithRelations) => void
  onDelete: (zone: ZoneWithRelations) => void
  onSelect: (zone: ZoneWithRelations) => void
  selectedZoneId?: string
}

export function buildZoneTableColumns({
  onEdit,
  onDelete,
  onSelect,
  selectedZoneId,
}: BuildZoneTableColumnsProps): DataTableColumn<ZoneWithRelations>[] {
  const t = (key: string) => i18n.t(`amministrazione:${key}`)

  return [
    {
      header: t('zoneTableColumns.name'),
      cell: (zone) => (
        <Button
          type="button"
          variant="link"
          onClick={() => onSelect(zone)}
          className={
            zone.id === selectedZoneId
              ? 'h-auto p-0 font-semibold text-foreground underline'
              : 'h-auto p-0 font-medium text-foreground'
          }
        >
          <span className="block max-w-64 truncate">{zone.name}</span>
        </Button>
      ),
    },
    { header: t('zoneTableColumns.city'), cell: (zone) => zone.cityRef?.name },
    { header: t('zoneTableColumns.region'), cell: (zone) => zone.region ?? '—' },
    {
      header: t('zoneTableColumns.status'),
      cell: (zone) => (
        <StatusBadge value={zone.active ? 'active' : 'inactive'}>
          {zone.active ? t('zoneTableColumns.active') : t('zoneTableColumns.inactive')}
        </StatusBadge>
      ),
    },
    {
      header: t('zoneTableColumns.actions'),
      headerClassName: 'w-24 text-right',
      cellClassName: 'text-right',
      isActions: true,
      cell: (zone) => (
        <>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={i18n.t('actions.edit', { ns: 'common' })}
            title={i18n.t('actions.edit', { ns: 'common' })}
            onClick={() => onEdit(zone)}
          >
            <PencilIcon className="size-4" color={ACTION_COLORS.edit} />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={i18n.t('actions.delete', { ns: 'common' })}
            title={i18n.t('actions.delete', { ns: 'common' })}
            onClick={() => onDelete(zone)}
          >
            <Trash2Icon className="size-4" color={ACTION_COLORS.delete} />
          </Button>
        </>
      ),
    },
  ]
}
