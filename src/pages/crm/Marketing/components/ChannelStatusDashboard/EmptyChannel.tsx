import { SendIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Button } from '@/components/ui/display/button'
import { Card, CardContent } from '@/components/ui/display/card'

function EmptyChannel() {
  const { t } = useTranslation('marketing')

  return (
    <Card>
      <CardContent className="grid justify-items-center gap-3 py-10 text-center">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-accent text-amber-700">
          <SendIcon className="size-6" />
        </span>

        <div className="grid gap-1">
          <p className="font-semibold">{t('channelStatusDashboard.emptyTitle')}</p>
          <p className="text-sm text-muted-foreground">
            {t('channelStatusDashboard.emptyDescription')}
          </p>
        </div>

        <Button nativeButton={false} render={<Link to="/marketing/invia" />}>
          {t('sections.invia.title')}
        </Button>
      </CardContent>
    </Card>
  )
}

export default EmptyChannel
