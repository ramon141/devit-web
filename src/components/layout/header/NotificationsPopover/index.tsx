import { ArrowRightIcon, Bell } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/display/button'
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/overlay/popover'
import { useNotificationList } from '@/pages/account/Notifiche/hooks/useNotificationList'
import {
  getNotificationLink,
  getNotificationLinkLabelKey,
  getNotificationTypeLabels,
  NOTIFICATION_POPOVER_LIMIT,
} from '@/shared/constants/domain/notifications'
import { useUnreadNotificationsCount } from '@/shared/hooks/session/useUnreadNotificationsCount'
import { CRM_BASE_PATH } from '@/shared/lib/crmBasePath'
import { formatDateTime } from '@/shared/utils/format/formatDate'

type NotificationLeadLinkProps = {
  link: string | null
  label: string
  onNavigate: () => void
}

function NotificationLeadLink({ link, label, onNavigate }: NotificationLeadLinkProps) {
  if (!link) return null

  return (
    <Link
      to={link}
      onClick={onNavigate}
      className="text-xs font-medium text-foreground underline underline-offset-2"
    >
      {label}
    </Link>
  )
}

// Popover com as últimas notificações, com link para a lista completa
function NotificationsPopover() {
  const { t } = useTranslation('common')
  const notificationTypeLabels = getNotificationTypeLabels(t)
  const unreadCount = useUnreadNotificationsCount()
  const { notifications, isLoading } = useNotificationList(NOTIFICATION_POPOVER_LIMIT)
  const [open, setOpen] = useState(false)

  function closePopover() {
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button variant="ghost" size="icon" className="relative">
            <Bell />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 flex size-4 items-center justify-center rounded-full bg-destructive text-[10px] text-destructive-foreground">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
            <span className="sr-only">{t('notificationsPopover.title')}</span>
          </Button>
        }
      />

      <PopoverContent
        align="end"
        className="w-80 shadow-xl duration-300 ease-out data-open:zoom-in-90"
      >
        <PopoverHeader>
          <PopoverTitle>{t('notificationsPopover.title')}</PopoverTitle>
        </PopoverHeader>

        <div className="grid divide-y divide-border">
          {!isLoading && notifications.length === 0 && (
            <p className="py-4 text-center text-xs text-muted-foreground">
              {t('notificationsPopover.empty')}
            </p>
          )}

          {notifications.map((notification, index) => (
            <div
              key={notification.id}
              // Entrada em cascata: cada item começa um pouco depois do anterior
              style={{ animationDelay: `${index * 60}ms` }}
              className="grid gap-0.5 px-2 py-2 hover:bg-accent
                hover:text-accent-foreground motion-safe:animate-in motion-safe:fade-in-0
                motion-safe:slide-in-from-top-2 motion-safe:duration-300
                motion-safe:fill-mode-backwards"
            >
              <p className="text-xs font-semibold text-muted-foreground">
                {notificationTypeLabels[notification.type] ?? notification.type}
              </p>
              <p className="truncate text-sm font-medium">{notification.title}</p>
              <NotificationLeadLink
                onNavigate={closePopover}
                link={getNotificationLink(notification)}
                label={t(`notificationsPopover.${getNotificationLinkLabelKey(notification)}`)}
              />
              <p className="text-[11px] text-muted-foreground">
                {formatDateTime(notification.createdAt)}
              </p>
            </div>
          ))}
        </div>

        <Button
          variant="ghost"
          size="sm"
          className="w-full"
          nativeButton={false}
          render={<Link to={`${CRM_BASE_PATH}/notifiche`} onClick={closePopover} />}
        >
          {t('notificationsPopover.viewAll')}
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
      </PopoverContent>
    </Popover>
  )
}

export default NotificationsPopover
