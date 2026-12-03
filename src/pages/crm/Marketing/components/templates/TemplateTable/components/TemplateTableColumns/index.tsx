import { StatusBadge } from '@/components/ui/display/status-badge'
import { ACTION_COLORS } from '@/shared/lib/actionColors'
import { PencilIcon, Trash2Icon } from 'lucide-react'
import { Button } from '@/components/ui/display/button'
import type { DataTableColumn } from '@/components/list/DataTable'
import type { CommunicationTemplate } from '@/api/generated/models'
import i18n from '@/i18n'

type BuildTemplateTableColumnsProps = {
  onEdit: (template: CommunicationTemplate) => void
  onDelete: (template: CommunicationTemplate) => void
}

export function buildTemplateTableColumns({
  onEdit,
  onDelete,
}: BuildTemplateTableColumnsProps): DataTableColumn<CommunicationTemplate>[] {
  const t = (key: string) => i18n.t(`marketing:${key}`)

  return [
    { header: t('templateTableColumns.name'), cell: (template) => <span className="font-medium">{template.name}</span> },
    { header: t('templateTableColumns.channel'), cell: (template) => t(`templateChannelOptions.${template.channel}`) },
    { header: t('templateTableColumns.category'), cell: (template) => t(`templateCategoryOptions.${template.category}`) },
    {
      header: t('templateTableColumns.status'),
      cell: (template) => (
        <StatusBadge value={template.active ? 'active' : 'inactive'}>
          {template.active ? t('templateTableColumns.active') : t('templateTableColumns.inactive')}
        </StatusBadge>
      ),
    },
    {
      header: t('templateTableColumns.actions'),
      headerClassName: 'w-24 text-right',
      cellClassName: 'text-right',
      isActions: true,
      cell: (template) => (
        <>
          <Button variant="ghost" size="icon-sm" onClick={() => onEdit(template)}>
            <PencilIcon className="size-4" color={ACTION_COLORS.edit} />
          </Button>
          <Button variant="ghost" size="icon-sm" onClick={() => onDelete(template)}>
            <Trash2Icon className="size-4" color={ACTION_COLORS.delete} />
          </Button>
        </>
      ),
    },
  ]
}
