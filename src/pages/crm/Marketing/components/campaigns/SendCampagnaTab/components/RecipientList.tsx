import { UsersIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/display/button'
import CheckboxListPicker, {
  type CheckboxListItem,
} from '@/pages/crm/Marketing/components/campaigns/CheckboxListPicker'

interface RecipientListProps {
  items: CheckboxListItem[]
  selectedIds: string[]
  onToggle: (id: string) => void
  search: string
  onSearchChange: (value: string) => void
  searchPlaceholder: string
  emptyMessage: string
  onSelectGroup: () => void
}

function RecipientList({ onSelectGroup, ...picker }: RecipientListProps) {
  const { t } = useTranslation('marketing')

  return (
    <div className="grid gap-2">
      <CheckboxListPicker {...picker} withAvatar listClassName="h-80" />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-muted-foreground">
          {t('sendCampaign.selectedCount', { count: picker.selectedIds.length })}
        </p>

        <Button type="button" variant="outline" size="sm" onClick={onSelectGroup}>
          <UsersIcon data-icon="inline-start" />
          {t('leadGroup.openButton')}
        </Button>
      </div>
    </div>
  )
}

export default RecipientList
