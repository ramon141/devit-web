import { useState } from 'react'
import { SaveIcon, Trash2Icon, XIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import ModalRegister from '@/components/feedback/ModalRegister'
import { Button } from '@/components/ui/display/button'
import { Separator } from '@/components/ui/display/separator'
import type { CalendarEventWithRelations } from '@/api/generated/models'
import { useCalendarEventForm } from '@/pages/crm/Agenda/hooks/form/useCalendarEventForm'
import CalendarEventFormFields from '@/pages/crm/Agenda/components/form/CalendarEventFormFields'
import CalendarEventParticipantsManager from '@/pages/crm/Agenda/components/managers/CalendarEventParticipantsManager'
import CalendarEventPropertiesManager from '@/pages/crm/Agenda/components/managers/CalendarEventPropertiesManager'
import CalendarEventAttachmentsManager from '@/pages/crm/Agenda/components/managers/CalendarEventAttachmentsManager'
import CalendarEventOutcomeSection from '@/pages/crm/Agenda/components/form/CalendarEventOutcomeSection'
import CalendarEventParticipantsDraftManager from '@/pages/crm/Agenda/components/managers/CalendarEventParticipantsDraftManager'
import CalendarEventPropertiesDraftManager from '@/pages/crm/Agenda/components/managers/CalendarEventPropertiesDraftManager'
import CalendarEventAttachmentsDraftManager from '@/pages/crm/Agenda/components/managers/CalendarEventAttachmentsDraftManager'
import CalendarEventOutcomeDraftSection from '@/pages/crm/Agenda/components/form/CalendarEventOutcomeDraftSection'
import PersonFormModal from '@/pages/crm/Clientes/components/PersonFormModal'

type CalendarEventFormModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  event?: CalendarEventWithRelations | null
  defaultDate?: string
  onRequestDelete?: (event: CalendarEventWithRelations) => void
}

function CalendarEventFormModal({
  open,
  onOpenChange,
  event,
  defaultDate,
  onRequestDelete,
}: CalendarEventFormModalProps) {
  const { t } = useTranslation('agenda')
  const [newClientOpen, setNewClientOpen] = useState(false)
  const { form, draft, isSubmitting, onSubmit } = useCalendarEventForm({
    open,
    event,
    defaultDate,
    onSaved: () => onOpenChange(false),
  })

  return (
    <ModalRegister
      open={open}
      onOpenChange={onOpenChange}
      title={event?.id ? t('agenda:formModal.editTitle') : t('agenda:formModal.createTitle')}
    >
      <form noValidate id="modal-agenda-form" onSubmit={onSubmit} className="grid gap-4">
        <CalendarEventFormFields form={form} />

        {event?.id ? (
          <>
            <Separator />
            <CalendarEventParticipantsManager calendarEventId={event.id} />
            <Separator />
            <CalendarEventPropertiesManager calendarEventId={event.id} />
            <Separator />
            <CalendarEventAttachmentsManager calendarEventId={event.id} />
            <Separator />
            <CalendarEventOutcomeSection calendarEventId={event.id} />
          </>
        ) : (
          <>
            <Separator />
            <CalendarEventParticipantsDraftManager
              participants={draft.participants}
              onAdd={draft.addParticipant}
              onRemove={draft.removeParticipant}
              onNewClient={() => setNewClientOpen(true)}
            />
            <Separator />
            <CalendarEventPropertiesDraftManager
              properties={draft.properties}
              onAdd={draft.addProperty}
              onRemove={draft.removeProperty}
            />
            <Separator />
            <CalendarEventAttachmentsDraftManager
              files={draft.attachmentFiles}
              onChange={draft.setAttachmentFiles}
            />
            <Separator />
            <CalendarEventOutcomeDraftSection
              outcomes={draft.outcomes}
              onAdd={draft.addOutcome}
              onRemove={draft.removeOutcome}
            />
          </>
        )}

        <div id="modal-btn-actions" className="flex items-center justify-between gap-2">
          {event && onRequestDelete ? (
            <Button
              type="button"
              variant="ghost"
              className="text-destructive"
              onClick={() => onRequestDelete(event)}
            >
              <Trash2Icon data-icon="inline-start" />
              {t('agenda:formModal.delete')}
            </Button>
          ) : (
            <span />
          )}

          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              <XIcon data-icon="inline-start" />
              {t('agenda:formModal.cancel')}
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              <SaveIcon data-icon="inline-start" />
              {t('agenda:formModal.save')}
            </Button>
          </div>
        </div>
      </form>

      {/* fora do <form>: o submit do cadastro borbulha pelo portal e enviaria o compromisso */}
      <PersonFormModal
        open={newClientOpen}
        onOpenChange={setNewClientOpen}
        onCreated={(created) => {
          if (!created.id) return

          draft.addParticipant({ personId: created.id, personName: created.name })
        }}
      />
    </ModalRegister>
  )
}

export default CalendarEventFormModal
