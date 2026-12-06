import {
  BellIcon,
  CalendarClockIcon,
  CheckIcon,
  ChevronRightIcon,
  CircleDollarSignIcon,
  FileClockIcon,
  FileTextIcon,
  FileXIcon,
  HouseIcon,
  HourglassIcon,
  UserPlusIcon,
  type LucideIcon,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import type { NotificationWithRelations } from '@/api/generated/models'
import { Button } from '@/components/ui/display/button'
import {
  getNotificationLink,
  getNotificationLinkLabelKey,
  getNotificationTypeLabels,
} from '@/shared/constants/domain/notifications'
import { cn } from '@/shared/lib/utils'
import { formatDateTime, formatTime } from '@/shared/utils/format/formatDate'

const TYPE_STYLES: Record<string, { icon: LucideIcon; className: string }> = {
  new_lead: { icon: UserPlusIcon, className: 'bg-blue-500/10 text-blue-600' },
  contract_expiring_soon: { icon: FileClockIcon, className: 'bg-orange-500/10 text-orange-600' },
  contract_expired: { icon: FileXIcon, className: 'bg-destructive/10 text-destructive' },
  proposal_received: { icon: FileTextIcon, className: 'bg-violet-500/10 text-violet-600' },
  sale_completed: { icon: CircleDollarSignIcon, className: 'bg-success/10 text-success' },
  event_reminder: { icon: CalendarClockIcon, className: 'bg-teal-500/10 text-teal-600' },
  property_match: { icon: HouseIcon, className: 'bg-primary/20 text-yellow-700' },
  property_available_again: { icon: HouseIcon, className: 'bg-success/10 text-success' },
  property_waitlist_turn: { icon: HourglassIcon, className: 'bg-primary/20 text-yellow-700' },
}

const FALLBACK_STYLE = { icon: BellIcon, className: 'bg-muted text-foreground' }

type NotificationItemProps = {
  notification: NotificationWithRelations
  isFirst: boolean
  onMarkAsRead: (id: string) => void
}

function NotificationItem({ notification, isFirst, onMarkAsRead }: NotificationItemProps) {
  const { t } = useTranslation('notifiche')
  const { t: tCommon } = useTranslation('common')
  const typeLabel = getNotificationTypeLabels(tCommon)[notification.type] ?? notification.type
  const { icon: Icon, className } = TYPE_STYLES[notification.type] ?? FALLBACK_STYLE
  const link = getNotificationLink(notification)
  const isUnread = !notification.readAt

  return (
    <li
      id={isFirst ? 'notifiche-first-item' : undefined}
      className={cn(
        'relative flex gap-3 px-4 py-3.5 transition-colors sm:gap-4 sm:px-5',
        isUnread && 'bg-accent/50',
        link && 'hover:bg-accent',
      )}
    >
      {isUnread && <span aria-hidden className="absolute inset-y-0 left-0 w-1 bg-primary" />}

      <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-full', className)}>
        <Icon aria-hidden className="size-5" />
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="font-medium">{typeLabel}</span>
          <span aria-hidden>·</span>
          <time dateTime={notification.createdAt} title={formatDateTime(notification.createdAt)}>
            {formatTime(notification.createdAt)}
          </time>
        </div>
        <p className={cn('text-sm', isUnread ? 'font-semibold' : 'font-medium text-foreground/70')}>
          {notification.title}
        </p>
        {notification.message && (
          <p className="line-clamp-2 text-sm text-muted-foreground">{notification.message}</p>
        )}
        {link && (
          // O ::after estende a área clicável do link para a linha inteira
          <Link
            to={link}
            className="mt-1 inline-flex items-center gap-0.5 text-xs font-semibold text-foreground after:absolute after:inset-0 hover:underline"
          >
            {tCommon(`notificationsPopover.${getNotificationLinkLabelKey(notification)}`)}
            <ChevronRightIcon aria-hidden className="size-3.5" />
          </Link>
        )}
      </div>

      {isUnread && notification.id && (
        <Button
          id={isFirst ? 'notifiche-mark-read-btn' : undefined}
          variant="outline"
          size="icon-sm"
          className="z-10 self-center bg-card"
          title={t('notificheList.markAsRead')}
          onClick={() => onMarkAsRead(notification.id as string)}
        >
          <CheckIcon className="size-4" />
          <span className="sr-only">{t('notificheList.markAsRead')}</span>
        </Button>
      )}
    </li>
  )
}

export default NotificationItem
