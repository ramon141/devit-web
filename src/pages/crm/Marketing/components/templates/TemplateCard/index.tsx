import { PencilIcon, Trash2Icon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { CommunicationTemplate } from '@/api/generated/models'
import { Button } from '@/components/ui/display/button'
import { Card, CardContent } from '@/components/ui/display/card'
import { StatusBadge } from '@/components/ui/display/status-badge'
import ChannelBadge from '@/pages/crm/Marketing/components/ChannelBadge'
import MessagePreview from '@/pages/crm/Marketing/components/templates/MessagePreview'
import { ACTION_COLORS } from '@/shared/lib/actionColors'

interface TemplateCardProps {
  template: CommunicationTemplate
  onEdit: (template: CommunicationTemplate) => void
  onDelete: (template: CommunicationTemplate) => void
}

function TemplateCard({ template, onEdit, onDelete }: TemplateCardProps) {
  const { t } = useTranslation('marketing')
  const status = template.active ? 'active' : 'inactive'

  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardContent className="flex flex-1 flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <ChannelBadge channel={template.channel} />

          <StatusBadge value={status}>{t(`templateTableColumns.${status}`)}</StatusBadge>
        </div>

        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold">{template.name}</h3>

          <p className="text-xs text-muted-foreground">
            {t(`templateCategoryOptions.${template.category}`)}
          </p>
        </div>

        <MessagePreview template={template} />

        <div className="flex justify-end gap-1">
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={t('modelliTab.edit')}
            onClick={() => onEdit(template)}
          >
            <PencilIcon className="size-4" color={ACTION_COLORS.edit} />
          </Button>

          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={t('modelliTab.delete')}
            onClick={() => onDelete(template)}
          >
            <Trash2Icon className="size-4" color={ACTION_COLORS.delete} />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default TemplateCard
