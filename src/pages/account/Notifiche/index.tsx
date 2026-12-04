import { useState } from 'react'
import { BellOffIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import AppLayout from '@/components/layout/shell/AppLayout'
import { Badge } from '@/components/ui/display/badge'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/display/tabs'
import JoyrideWrapper from '@/components/feedback/JoyrideWrapper'
import TourFab from '@/components/feedback/TourFab'
import NotificationItem from '@/pages/account/Notifiche/components/NotificationItem'
import { useNotificheTour } from '@/pages/account/Notifiche/hooks/useNotificheTour'
import { useNotificationList } from '@/pages/account/Notifiche/hooks/useNotificationList'
import { groupByDay } from '@/pages/account/Notifiche/utils/groupByDay'

const FILTER_ALL = 'all'
const FILTER_UNREAD = 'unread'

function Notifiche() {
  const { t } = useTranslation('notifiche')
  const { notifications, isLoading, markAsRead } = useNotificationList()
  const [filter, setFilter] = useState(FILTER_ALL)
  const unread = notifications.filter((notification) => !notification.readAt)
  const unreadCount = unread.length
  const visible = filter === FILTER_UNREAD ? unread : notifications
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

      <div id="notifiche-list" className="grid gap-4">
        <Tabs value={filter} onValueChange={setFilter}>
          <TabsList>
            <TabsTrigger value={FILTER_ALL}>{t('notificheList.all')}</TabsTrigger>
            <TabsTrigger value={FILTER_UNREAD}>
              {t('notificheList.unread')}
              {unreadCount > 0 && <Badge>{unreadCount}</Badge>}
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {!isLoading && visible.length === 0 && (
          <div className="grid justify-items-center gap-2 rounded-xl bg-card py-12 text-center text-muted-foreground ring-1 ring-border">
            <BellOffIcon aria-hidden className="size-8" />
            <p>{t(filter === FILTER_UNREAD ? 'notificheList.emptyUnread' : 'notificheList.emptyState')}</p>
          </div>
        )}

        {groupByDay(visible).map((group, groupIndex) => (
          <section key={group.day} className="grid gap-2">
            <h3 className="px-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              {group.relative ? t(`notificheList.${group.relative}`) : group.day}
            </h3>
            <ul className="divide-y divide-border overflow-hidden rounded-xl bg-card ring-1 ring-border">
              {group.items.map((notification, index) => (
                <NotificationItem
                  key={notification.id}
                  notification={notification}
                  isFirst={groupIndex === 0 && index === 0}
                  onMarkAsRead={markAsRead}
                />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </AppLayout>
  )
}

export default Notifiche
