import { StatusBadge } from '@/components/ui/display/status-badge'
import { ACTION_COLORS } from '@/shared/lib/actionColors'
import { PencilIcon, Trash2Icon } from 'lucide-react'
import { Button } from '@/components/ui/display/button'
import type { DataTableColumn } from '@/components/list/DataTable'
import type { PropertyCategory } from '@/api/generated/models'
import i18n from '@/i18n'

type BuildCategoryTableColumnsProps = {
  onEdit: (category: PropertyCategory) => void
  onDelete: (category: PropertyCategory) => void
}

export function buildCategoryTableColumns({
  onEdit,
  onDelete,
}: BuildCategoryTableColumnsProps): DataTableColumn<PropertyCategory>[] {
  const t = (key: string) => i18n.t(`amministrazione:${key}`)

  return [
    {
      header: t('categoryTableColumns.name'),
      cell: (category) => <span className="font-medium">{category.name}</span>,
    },
    { header: t('categoryTableColumns.slug'), cell: (category) => category.slug },
    { header: t('categoryTableColumns.order'), cell: (category) => category.displayOrder ?? '—' },
    {
      header: t('categoryTableColumns.status'),
      cell: (category) => (
        <StatusBadge value={category.active ? 'active' : 'inactive'}>
          {category.active ? t('categoryTableColumns.active') : t('categoryTableColumns.inactive')}
        </StatusBadge>
      ),
    },
    {
      header: t('categoryTableColumns.actions'),
      headerClassName: 'w-24 text-right',
      cellClassName: 'text-right',
      isActions: true,
      cell: (category) => (
        <>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={i18n.t('actions.edit', { ns: 'common' })}
            title={i18n.t('actions.edit', { ns: 'common' })}
            onClick={() => onEdit(category)}
          >
            <PencilIcon className="size-4" color={ACTION_COLORS.edit} />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={i18n.t('actions.delete', { ns: 'common' })}
            title={i18n.t('actions.delete', { ns: 'common' })}
            onClick={() => onDelete(category)}
          >
            <Trash2Icon className="size-4" color={ACTION_COLORS.delete} />
          </Button>
        </>
      ),
    },
  ]
}
