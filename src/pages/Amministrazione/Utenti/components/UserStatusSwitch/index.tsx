import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { UserExcludingPasswordHashWithRelations } from '@/api/generated/models'
import { UserInfo } from '@/app/auth'
import ConfirmPopup from '@/components/feedback/ConfirmPopup'
import { Switch } from '@/components/ui/form/switch'
import { useToggleUserActive } from '@/pages/Amministrazione/Utenti/hooks/useToggleUserActive'

function UserStatusSwitch({ user }: { user: UserExcludingPasswordHashWithRelations }) {
  const { t } = useTranslation('amministrazione')
  const { handleToggle, isPending } = useToggleUserActive()
  const [open, setOpen] = useState(false)
  const active = !!user.active
  const key = active ? 'deactivate' : 'activate'

  function confirm() {
    if (user.id) handleToggle(user.id, !active)
    setOpen(false)
  }

  return (
    <>
      <label className="flex items-center gap-2">
        {/* Ninguém desativa o próprio acesso */}
        <Switch
          checked={active}
          disabled={isPending || user.id === UserInfo.getUserId()}
          onCheckedChange={() => setOpen(true)}
          aria-label={t(`userStatus.${key}.title`)}
        />
        {t(active ? 'userTableColumns.active' : 'userTableColumns.inactive')}
      </label>

      <ConfirmPopup
        open={open}
        onOpenChange={setOpen}
        title={t(`userStatus.${key}.title`)}
        description={t(`userStatus.${key}.description`, { fullName: user.fullName })}
        variant={active ? 'destructive' : 'default'}
        confirmLabel={t(`userStatus.${key}.confirm`)}
        onConfirm={confirm}
      />
    </>
  )
}

export default UserStatusSwitch
