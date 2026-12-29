import { useTranslation } from 'react-i18next'
import type { UserExcludingPasswordHashWithRelations } from '@/api/generated/models'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/display/avatar'
import { getInitials } from '@/shared/utils/format/getInitials'
import { getAvatarStyle } from '@/pages/Amministrazione/Utenti/utils/getAvatarStyle'

interface UserNameCellProps {
  user: UserExcludingPasswordHashWithRelations
  avatarUrl?: string
}

// Mostra a foto; sem foto, as iniciais sobre a cor do usuário na agenda
function UserNameCell({ user, avatarUrl }: UserNameCellProps) {
  const { t } = useTranslation('amministrazione')
  const color = user.calendarColor

  return (
    <span className="flex items-center gap-3">
      <Avatar
        aria-hidden
        title={color ? undefined : t('userTableColumns.noColor')}
        className={avatarUrl ? 'border-2' : undefined}
        style={avatarUrl && color ? { borderColor: color } : undefined}
      >
        {avatarUrl && <AvatarImage src={avatarUrl} alt={user.fullName} />}

        <AvatarFallback
          className="border-2 border-transparent bg-accent text-xs font-semibold text-amber-700"
          style={color ? getAvatarStyle(color) : undefined}
        >
          {getInitials(user.fullName)}
        </AvatarFallback>
      </Avatar>

      <span className="font-medium">{user.fullName}</span>
    </span>
  )
}

export default UserNameCell
