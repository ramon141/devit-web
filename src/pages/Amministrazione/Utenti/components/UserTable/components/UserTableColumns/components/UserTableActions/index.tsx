import i18n from '@/i18n'
import { ACTION_COLORS } from '@/shared/lib/actionColors'
import { PencilIcon, Trash2Icon } from 'lucide-react'
import { Button } from '@/components/ui/display/button'
import type { UserExcludingPasswordHashWithRelations } from '@/api/generated/models'

type UserTableActionsProps = {
  user: UserExcludingPasswordHashWithRelations
  onEdit: (user: UserExcludingPasswordHashWithRelations) => void
  onDelete: (user: UserExcludingPasswordHashWithRelations) => void
}

function UserTableActions({ user, onEdit, onDelete }: UserTableActionsProps) {
  return (
    <>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={i18n.t('actions.edit', { ns: 'common' })}
        title={i18n.t('actions.edit', { ns: 'common' })}
        onClick={() => onEdit(user)}
      >
        <PencilIcon className="size-4" color={ACTION_COLORS.edit} />
      </Button>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={i18n.t('actions.delete', { ns: 'common' })}
        title={i18n.t('actions.delete', { ns: 'common' })}
        onClick={() => onDelete(user)}
      >
        <Trash2Icon className="size-4" color={ACTION_COLORS.delete} />
      </Button>
    </>
  )
}

export default UserTableActions
