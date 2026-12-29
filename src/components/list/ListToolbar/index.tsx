import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import ListHeader from '@/components/list/ListHeader'
import NewRecordButton from '@/components/list/NewRecordButton'

type ListToolbarProps = {
  search: string
  onSearchChange: (value: string) => void
  searchPlaceholder?: string
  onNewClick?: () => void
  newLabel?: string
  newIcon?: LucideIcon
  filters?: ReactNode
  searchWrapperId?: string
  newButtonId?: string
  embedded?: boolean
}

// Cabeçalho com busca + botão "Nuovo" usado em toda tela de listagem
function ListToolbar({ onNewClick, newLabel, newIcon, newButtonId, ...headerProps }: ListToolbarProps) {
  const { t } = useTranslation('common')

  return (
    <ListHeader
      {...headerProps}
      actions={
        onNewClick && (
          <NewRecordButton
            id={newButtonId}
            label={newLabel ?? t('listToolbar.newLabel')}
            icon={newIcon}
            onClick={onNewClick}
          />
        )
      }
    />
  )
}

export default ListToolbar
