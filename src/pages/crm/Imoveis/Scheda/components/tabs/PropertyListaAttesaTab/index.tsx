import { useState } from 'react'
import { PlusIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { PropertyWaitlistEntryView } from '@/api/generated/models'
import ConfirmPopup from '@/components/feedback/ConfirmPopup'
import { Button } from '@/components/ui/display/button'
import WaitlistAddModal from './components/WaitlistAddModal'
import WaitlistEmptyState from './components/WaitlistEmptyState'
import WaitlistEntryRow from './components/WaitlistEntryRow'
import WaitlistNoteModal from './components/WaitlistNoteModal'
import { usePropertyWaitlist } from './hooks/usePropertyWaitlist'
import { toWaitlistKey } from './hooks/useWaitlistSubjectOptions'

type PropertyListaAttesaTabProps = {
  propertyId: string
}

function PropertyListaAttesaTab({ propertyId }: PropertyListaAttesaTabProps) {
  const { t } = useTranslation('imoveis')
  const { entries, isLoading, add, remove, notify, move, saveNote } = usePropertyWaitlist(propertyId)
  const [addOpen, setAddOpen] = useState(false)
  const [noteEntry, setNoteEntry] = useState<PropertyWaitlistEntryView | null>(null)
  const [removeEntry, setRemoveEntry] = useState<PropertyWaitlistEntryView | null>(null)

  const takenKeys = entries.map((entry) => toWaitlistKey(entry.kind, entry.subject.id))

  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold">
          {t('scheda.waitlistTab.title')} ({entries.length})
        </h3>
        <Button type="button" onClick={() => setAddOpen(true)}>
          <PlusIcon data-icon="inline-start" />
          {t('scheda.waitlistTab.add')}
        </Button>
      </div>

      {!isLoading && entries.length === 0 && <WaitlistEmptyState onAdd={() => setAddOpen(true)} />}

      <div>
        {entries.map((entry, index) => (
          <WaitlistEntryRow
            key={entry.id}
            entry={entry}
            isFirst={index === 0}
            isLast={index === entries.length - 1}
            onMove={move}
            onNotify={notify}
            onEditNote={setNoteEntry}
            onRemove={setRemoveEntry}
          />
        ))}
      </div>

      <WaitlistAddModal
        open={addOpen}
        onOpenChange={setAddOpen}
        takenKeys={takenKeys}
        onSubmit={(subject, notes) => add(subject, notes, () => setAddOpen(false))}
      />

      <WaitlistNoteModal
        open={!!noteEntry}
        onOpenChange={(open) => !open && setNoteEntry(null)}
        initialNotes={noteEntry?.notes ?? ''}
        onSubmit={(notes) => noteEntry && saveNote(noteEntry.id, notes, () => setNoteEntry(null))}
      />

      <ConfirmPopup
        open={!!removeEntry}
        onOpenChange={(open) => !open && setRemoveEntry(null)}
        title={t('scheda.waitlistTab.removeTitle')}
        description={t('scheda.waitlistTab.removeDescription', { name: removeEntry?.subject.name ?? '' })}
        variant="destructive"
        confirmLabel={t('scheda.waitlistTab.removeConfirm')}
        onConfirm={() => {
          if (removeEntry) remove(removeEntry.id)
          setRemoveEntry(null)
        }}
      />
    </div>
  )
}

export default PropertyListaAttesaTab
