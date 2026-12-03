import { PlusIcon, UserPlusIcon } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/display/button'
import RemovableRow from '@/components/list/RemovableRow'
import SearchableSelect from '@/components/fields/SearchableSelect'
import { usePersonSearchOptions } from '@/shared/hooks/search/usePersonSearchOptions'
import type { DraftParticipant } from '@/pages/crm/Agenda/hooks/form/useCalendarEventDraft'

type CalendarEventParticipantsDraftManagerProps = {
  participants: DraftParticipant[]
  onAdd: (participant: DraftParticipant) => void
  onRemove: (personId: string) => void
  onNewClient: () => void
}

function CalendarEventParticipantsDraftManager({
  participants,
  onAdd,
  onRemove,
  onNewClient,
}: CalendarEventParticipantsDraftManagerProps) {
  const { t } = useTranslation('agenda')
  const [personId, setPersonId] = useState('')
  const { options, people, isLoading, setSearch } = usePersonSearchOptions(personId)

  function handleAdd() {
    const person = people.find((item) => item.id === personId)
    if (!person?.id) return

    onAdd({ personId: person.id, personName: person.name })
    setPersonId('')
  }

  return (
    <div className="grid gap-3">
      <p className="text-sm font-medium">{t('agenda:participantsManager.title')}</p>

      {participants.map((participant) => (
        <RemovableRow key={participant.personId} onRemove={() => onRemove(participant.personId)}>
          <span className="text-sm">{participant.personName}</span>
        </RemovableRow>
      ))}

      <div className="flex flex-wrap items-end gap-2">
        <div className="min-w-52 flex-1">
          <SearchableSelect
            label={t('agenda:participantsManager.label')}
            value={personId}
            onValueChange={setPersonId}
            options={options}
            isLoading={isLoading}
            onSearchChange={setSearch}
            placeholder={t('agenda:participantsManager.placeholder')}
            searchPlaceholder={t('agenda:participantsManager.searchPlaceholder')}
          />
        </div>
        <Button type="button" className="h-10" onClick={handleAdd}>
          <PlusIcon data-icon="inline-start" />
          {t('agenda:participantsManager.add')}
        </Button>
        <Button type="button" variant="outline" className="h-10" onClick={onNewClient}>
          <UserPlusIcon data-icon="inline-start" />
          {t('agenda:participantsManager.newClient')}
        </Button>
      </div>
    </div>
  )
}

export default CalendarEventParticipantsDraftManager
