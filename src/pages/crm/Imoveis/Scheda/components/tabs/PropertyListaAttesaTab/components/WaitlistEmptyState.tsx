import { HourglassIcon, PlusIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/display/button'

type WaitlistEmptyStateProps = {
  onAdd: () => void
}

function WaitlistEmptyState({ onAdd }: WaitlistEmptyStateProps) {
  const { t } = useTranslation('imoveis')

  return (
    <div className="grid justify-items-center gap-2 py-10 text-center">
      <HourglassIcon className="size-9 text-muted-foreground" />
      <p className="text-sm font-semibold">{t('scheda.waitlistTab.emptyTitle')}</p>
      <p className="max-w-sm text-sm text-muted-foreground">{t('scheda.waitlistTab.emptyDescription')}</p>
      <Button type="button" onClick={onAdd}>
        <PlusIcon data-icon="inline-start" />
        {t('scheda.waitlistTab.add')}
      </Button>
    </div>
  )
}

export default WaitlistEmptyState
