import { useState } from 'react'
import { UserPlusIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/display/button'
import NotificationsPopover from '@/components/layout/header/NotificationsPopover'
import GlobalSearch from '@/components/layout/nav/GlobalSearch'
import PersonFormModal from '@/pages/crm/Clientes/components/PersonFormModal'

type HeaderActionsProps = {
  className?: string
  hideSearch?: boolean
  compactSearch?: boolean
}

// Ações fixas do header (nuovo contatto, notifiche), reusadas no desktop e no mobile
function HeaderActions({ className, hideSearch, compactSearch }: HeaderActionsProps) {
  const { t } = useTranslation('common')
  const [newContactOpen, setNewContactOpen] = useState(false)

  return (
    <div className={className}>
      {!hideSearch && <GlobalSearch compact={compactSearch} />}

      <Button
        variant="ghost"
        size="icon"
        title={t('headerActions.newContact')}
        aria-label={t('headerActions.newContact')}
        onClick={() => setNewContactOpen(true)}
      >
        <UserPlusIcon className="size-4.5" />
      </Button>

      <NotificationsPopover />

      <PersonFormModal open={newContactOpen} onOpenChange={setNewContactOpen} />
    </div>
  )
}

export default HeaderActions
