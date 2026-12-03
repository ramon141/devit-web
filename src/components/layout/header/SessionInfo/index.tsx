import type { CSSProperties } from 'react'
import { UserIcon, LogOutIcon } from 'lucide-react'
import { useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { useSessionInfo } from '@/shared/hooks/session/useSessionInfo'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/display/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/overlay/dropdown-menu'
import { cn } from '@/shared/lib/utils'
import { Auth } from '@/app/auth'
import { CRM_BASE_PATH } from '@/shared/lib/crmBasePath'

type SessionInfoProps = {
  className?: string
  avatarOnly?: boolean
}

function initials(fullName: string) {
  const parts = fullName.trim().split(/\s+/)
  return ((parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '')).toUpperCase()
}

// Nome e livello dell'utente loggato, fisso in ogni schermata
function SessionInfo({ className, avatarOnly = false }: SessionInfoProps) {
  const { t } = useTranslation('common')
  const { user, fullName, accessLevelLabel, avatarUrl } = useSessionInfo()
  const navigate = useNavigate()

  if (!fullName) return null

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button type="button" className={cn('flex items-center gap-2 rounded-lg', className)}>
            {!avatarOnly && (
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{fullName}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {accessLevelLabel}
                </p>
              </div>
            )}

            <Avatar
              className={cn('size-9', user?.calendarColor && 'ring-2')}
              style={
                user?.calendarColor
                  ? ({ '--tw-ring-color': user.calendarColor } as CSSProperties)
                  : undefined
              }
            >
              <AvatarImage src={avatarUrl} alt={fullName} />
              <AvatarFallback>{initials(fullName)}</AvatarFallback>
            </Avatar>
          </button>
        }
      />

      <DropdownMenuContent align="end">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{fullName}</DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => navigate(`${CRM_BASE_PATH}/profilo`)}>
          <UserIcon />
          {t('sessionInfo.myProfile')}
        </DropdownMenuItem>
        <DropdownMenuItem variant="destructive" onClick={() => Auth.logout()}>
          <LogOutIcon />
          {t('sessionInfo.logout')}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default SessionInfo
