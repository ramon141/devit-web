import { SendIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/display/button'
import { Checkbox } from '@/components/ui/form/checkbox'
import type { MatchesToolbarProps } from './MatchesToolbar'

function SendBar(props: MatchesToolbarProps) {
  const { t } = useTranslation('marketing')
  const { clients, properties, selectableCount } = props

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-3">
      <label className="flex items-center gap-2 pl-0.5 text-sm">
        <Checkbox
          checked={props.allSelected}
          onCheckedChange={props.onToggleAll}
          disabled={selectableCount === 0}
        />
        {t('matches.selectAll', { count: selectableCount })}
      </label>

      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm text-muted-foreground">
          {t('matches.selectedSummary', { clients, properties })}
        </span>
        <Button
          id="marketing-matches-send"
          type="button"
          disabled={clients === 0 || props.sending}
          onClick={props.onSend}
        >
          <SendIcon data-icon="inline-start" />
          {t('matches.sendNow')}
        </Button>
      </div>
    </div>
  )
}

export default SendBar
