import { ChevronDownIcon, TriangleAlertIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Avatar, AvatarFallback } from '@/components/ui/display/avatar'
import { getInitials } from '@/shared/utils/format/getInitials'

type ClientGroupHeaderProps = {
  name: string
  count: number
  total: number
  isOpen: boolean
  reachable: boolean
  isEmail: boolean
  onClick: () => void
}

function ClientGroupHeader(props: ClientGroupHeaderProps) {
  const { t } = useTranslation('marketing')
  const { name, count, total, isOpen, reachable, isEmail, onClick } = props

  return (
    <button
      type="button"
      aria-expanded={isOpen}
      onClick={onClick}
      className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left"
    >
      <Avatar className="hidden sm:flex">
        <AvatarFallback className={reachable ? 'bg-accent font-semibold text-amber-700' : ''}>
          {getInitials(name)}
        </AvatarFallback>
      </Avatar>

      <span className="grid min-w-0 flex-1">
        <span className="break-words text-sm font-semibold sm:truncate">{name}</span>

        <span className="flex flex-wrap items-center gap-x-3 text-xs text-muted-foreground">
          {t('matches.groupCount', { selected: count, total })}

          {!reachable && (
            <span className="flex items-center gap-1 text-amber-700">
              <TriangleAlertIcon className="size-3" />
              {t(isEmail ? 'sendCampaign.missingEmail' : 'sendCampaign.missingPhone')}
            </span>
          )}
        </span>
      </span>

      <ChevronDownIcon
        className={`size-4 shrink-0 text-muted-foreground transition-transform
          ${isOpen ? 'rotate-180' : ''}`}
      />
    </button>
  )
}

export default ClientGroupHeader
