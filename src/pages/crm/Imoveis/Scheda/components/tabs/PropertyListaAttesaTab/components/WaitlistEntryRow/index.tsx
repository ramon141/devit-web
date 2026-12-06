import { ArrowDownIcon, ArrowUpIcon, BellRingIcon, MoreHorizontalIcon, PencilIcon, Trash2Icon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { PropertyWaitlistEntryView } from '@/api/generated/models'
import BrokerChip from '@/components/fields/BrokerChip'
import { Badge } from '@/components/ui/display/badge'
import { Button } from '@/components/ui/display/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/overlay/dropdown-menu'
import { formatDate } from '@/shared/utils/format/formatDate'

type WaitlistEntryRowProps = {
  entry: PropertyWaitlistEntryView
  isFirst: boolean
  isLast: boolean
  onMove: (entryId: string, position: number) => void
  onNotify: (entryId: string) => void
  onEditNote: (entry: PropertyWaitlistEntryView) => void
  onRemove: (entry: PropertyWaitlistEntryView) => void
}

function WaitlistEntryRow({ entry, isFirst, isLast, onMove, onNotify, onEditNote, onRemove }: WaitlistEntryRowProps) {
  const { t } = useTranslation('imoveis')
  const kindLabel = entry.kind === 'lead' ? t('scheda.waitlistTab.kindLead') : t('scheda.waitlistTab.kindPerson')
  const contact = [entry.subject.phone, entry.subject.email].filter(Boolean).join(' · ')

  return (
    <div className="flex flex-wrap items-start gap-3 border-b border-border px-1 py-3 last:border-b-0">
      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-secondary text-sm font-bold text-primary">
        {entry.position}
      </span>

      <div className="grid min-w-0 flex-1 gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold">{entry.subject.name}</span>
          <Badge variant={entry.kind === 'lead' ? 'secondary' : 'outline'}>{kindLabel}</Badge>
          {entry.status === 'notified' && (
            <Badge>{t('scheda.waitlistTab.notified', { date: formatDate(entry.notifiedAt) })}</Badge>
          )}
        </div>

        {contact && <span className="text-sm text-muted-foreground">{contact}</span>}
        {entry.notes && <span className="text-sm italic text-muted-foreground">“{entry.notes}”</span>}

        {entry.responsibleBroker && (
          <div>
            <BrokerChip
              broker={{
                fullName: entry.responsibleBroker.name,
                calendarColor: entry.responsibleBroker.color,
              }}
            />
          </div>
        )}
      </div>

      <div className="ml-auto flex shrink-0 items-center gap-1">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          title={t('scheda.waitlistTab.moveUp')}
          disabled={isFirst}
          onClick={() => onMove(entry.id, entry.position - 1)}
        >
          <ArrowUpIcon className="size-4" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          title={t('scheda.waitlistTab.moveDown')}
          disabled={isLast}
          onClick={() => onMove(entry.id, entry.position + 1)}
        >
          <ArrowDownIcon className="size-4" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button type="button" variant="ghost" size="icon-sm" title={t('scheda.waitlistTab.actions')}>
                <MoreHorizontalIcon className="size-4" />
              </Button>
            }
          />
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onNotify(entry.id)}>
              <BellRingIcon className="size-4" />
              {t('scheda.waitlistTab.notifyNow')}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onEditNote(entry)}>
              <PencilIcon className="size-4" />
              {t('scheda.waitlistTab.editNote')}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onRemove(entry)}>
              <Trash2Icon className="size-4" />
              {t('scheda.waitlistTab.remove')}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}

export default WaitlistEntryRow
