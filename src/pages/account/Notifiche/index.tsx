import { CheckIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import AppLayout from '@/components/layout/shell/AppLayout'
import { Button } from '@/components/ui/display/button'
import JoyrideWrapper from '@/components/feedback/JoyrideWrapper'
import TourFab from '@/components/feedback/TourFab'
import { useNotificheTour } from '@/pages/account/Notifiche/hooks/useNotificheTour'
import { useNotificationList } from '@/pages/account/Notifiche/hooks/useNotificationList'
import { Link } from 'react-router'
import { getNotificationLink, getNotificationTypeLabels } from '@/shared/constants/domain/notifications'
import { formatDateTime } from '@/shared/utils/format/formatDate'

function Notifiche() {
  const { t } = useTranslation('notifiche')
  const { t: tCommon } = useTranslation('common')
  const notificationTypeLabels = getNotificationTypeLabels(tCommon)
  const { notifications, isLoading, markAsRead } = useNotificationList()
  const { run, stepIndex, tourKey, steps, handleJoyrideCallback, startTour } = useNotificheTour()

  return (
    <AppLayout
      title={t('notificheList.title')}
      description={t('notificheList.description')}
    >
      <JoyrideWrapper
        steps={steps}
        run={run}
        stepIndex={stepIndex}
        tourKey={tourKey}
        onEvent={handleJoyrideCallback}
      />
      <TourFab onClick={startTour} />

      <div id="notifiche-list" className="grid gap-2">
        {!isLoading && notifications.length === 0 && (
          <p className="py-8 text-center text-muted-foreground">{t('notificheList.emptyState')}</p>
        )}

        {notifications.map((notification, index) => (
          <div
            key={notification.id}
            id={index === 0 ? 'notifiche-first-item' : undefined}
            className="flex items-center justify-between gap-3 rounded-xl bg-card px-4 py-3 ring-1 ring-border"
          >
            <div className="min-w-0">
              <p className="text-xs font-medium text-primary">
                {notificationTypeLabels[notification.type] ?? notification.type}
              </p>
              <p className="truncate text-sm font-medium">{notification.title}</p>
              {notification.message && (
                <p className="truncate text-sm text-muted-foreground">{notification.message}</p>
              )}
              {getNotificationLink(notification) && (
                <Link
                  to={getNotificationLink(notification) ?? ''}
                  className="text-xs text-primary hover:underline"
                >
                  {tCommon('notificationsPopover.openLead')}
                </Link>
              )}
              <p className="text-xs text-muted-foreground">
                {formatDateTime(notification.createdAt)}
              </p>
            </div>

            {!notification.readAt && notification.id && (
              <Button
                id={index === 0 ? 'notifiche-mark-read-btn' : undefined}
                variant="ghost"
                size="icon-sm"
                onClick={() => markAsRead(notification.id as string)}
              >
                <CheckIcon className="size-4" />
                <span className="sr-only">{t('notificheList.markAsRead')}</span>
              </Button>
            )}
          </div>
        ))}
      </div>
    </AppLayout>
  )
}

export default Notifiche
