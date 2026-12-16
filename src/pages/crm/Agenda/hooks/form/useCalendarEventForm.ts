import { useEffect } from 'react'
import dayjs from 'dayjs'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useQueryClient } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import {
  getCalendarEventControllerFindQueryKey,
  useCalendarEventControllerCreate,
  useCalendarEventControllerUpdateById,
} from '@/api/generated/api'
import type { CalendarEventWithRelations } from '@/api/generated/models'
import { DEFAULT_DURATION_MINUTES } from '@/shared/constants/domain/agenda'
import { usePromisePopup } from '@/app/contexts/PromisePopupContext'
import { getErrorMessageFromRequest, type ApiErrorResponse } from '@/shared/utils/errors/getErrorMessageFromRequest'
import { emptyStringsToNull } from '@/shared/utils/convert/emptyStringsToNull'
import {
  createCalendarEventSchema,
  type CalendarEventFormValues,
} from '@/pages/crm/Agenda/schemas/calendarEventSchema'
import { useCalendarEventDraft } from '@/pages/crm/Agenda/hooks/form/useCalendarEventDraft'
import { useUploadDraftAttachments } from '@/pages/crm/Agenda/hooks/form/useUploadDraftAttachments'

function buildDraftPayload(draft: ReturnType<typeof useCalendarEventDraft>) {
  return {
    participants: draft.participants.map((participant) => ({ personId: participant.personId })),
    linkedProperties: draft.properties.map((property) => ({ propertyId: property.propertyId })),
    outcomes: draft.outcomes.map((outcome) => ({ outcome })),
  }
}

function getDefaultSlot(defaultDate?: string) {
  const hasTime = !!defaultDate && defaultDate.includes('T')
  const start = defaultDate ? dayjs(defaultDate) : dayjs()
  const base = start.isValid() ? start : dayjs()

  return {
    startDate: base.format('YYYY-MM-DD'),
    startTime: hasTime ? base.format('HH:mm') : '09:00',
    endTime: hasTime
      ? base.add(DEFAULT_DURATION_MINUTES, 'minute').format('HH:mm')
      : '09:30',
  }
}

function emptyValues(defaultDate?: string): CalendarEventFormValues {
  return {
    title: '',
    type: 'generic_appointment',
    ...getDefaultSlot(defaultDate),
    allDay: false,
    leadId: '',
    ownerId: '',
    brokerId: '',
    place: '',
    confirmationStatus: 'pending',
    reminder: 'none',
    recurrence: 'none',
    keysLocation: '',
    origin: '',
    backgroundColor: '',
    private: false,
    description: '',
  }
}

function eventToFormValues(event: CalendarEventWithRelations): CalendarEventFormValues {
  return {
    title: event.title,
    type: event.type,
    startDate: dayjs(event.startAt).format('YYYY-MM-DD'),
    startTime: dayjs(event.startAt).format('HH:mm'),
    endTime: dayjs(event.endAt).format('HH:mm'),
    allDay: event.allDay ?? false,
    leadId: event.leadId ?? '',
    ownerId: event.ownerId ?? '',
    brokerId: event.brokerId ?? '',
    place: event.place ?? '',
    confirmationStatus: event.confirmationStatus ?? 'pending',
    reminder: event.reminder ?? 'none',
    recurrence: event.recurrence ?? 'none',
    keysLocation: event.keysLocation ?? '',
    origin: event.origin ?? '',
    backgroundColor: event.backgroundColor ?? '',
    private: event.private ?? false,
    description: event.description ?? '',
  }
}

type UseCalendarEventFormProps = {
  open?: boolean
  event?: CalendarEventWithRelations | null
  defaultDate?: string
  onSaved: () => void
}

export function useCalendarEventForm({ open, event, defaultDate, onSaved }: UseCalendarEventFormProps) {
  const { t } = useTranslation('agenda')
  const queryClient = useQueryClient()
  const { promisePopup } = usePromisePopup()
  const { mutateAsync: create, isPending: creating } = useCalendarEventControllerCreate()
  const { mutateAsync: update, isPending: updating } = useCalendarEventControllerUpdateById()
  const draft = useCalendarEventDraft()
  const uploadDraftAttachments = useUploadDraftAttachments()

  const form = useForm<CalendarEventFormValues>({
    resolver: zodResolver(createCalendarEventSchema(t)),
    defaultValues: emptyValues(defaultDate),
  })

  // Reseta ao trocar de evento e a cada abertura: descarta rascunho não salvo
  useEffect(() => {
    if (open === false) return

    form.reset(event ? eventToFormValues(event) : emptyValues(defaultDate))
    draft.reset()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, event, defaultDate, form])

  function onSubmit(values: CalendarEventFormValues) {
    const cleaned = emptyStringsToNull(values)

    // allDay: ignora os horários e usa os limites do dia
    const start = values.allDay
      ? dayjs(values.startDate).startOf('day')
      : dayjs(`${values.startDate}T${values.startTime}`)
    const end = values.allDay
      ? dayjs(values.startDate).endOf('day')
      : dayjs(`${values.startDate}T${values.endTime}`)

    const data = {
      title: values.title,
      type: values.type,
      confirmationStatus: values.confirmationStatus,
      reminder: values.reminder,
      recurrence: values.recurrence,
      private: values.private,
      allDay: values.allDay,
      leadId: cleaned.leadId,
      ownerId: cleaned.ownerId,
      brokerId: cleaned.brokerId,
      place: cleaned.place,
      description: cleaned.description,
      keysLocation: cleaned.keysLocation,
      origin: values.origin || null,
      backgroundColor: cleaned.backgroundColor,
      startAt: start.toISOString(),
      endAt: end.toISOString(),
    }

    const promise: Promise<string[]> = event?.id
      ? update({ id: event.id, data }).then(() => [])
      : create({ data: { ...data, ...buildDraftPayload(draft) } }).then((created) =>
        uploadDraftAttachments(created.id ?? '', draft.attachmentFiles)
      )

    promisePopup(promise, {
      pending: event ? t('agenda:toasts.form.saving') : t('agenda:toasts.form.creating'),
      success: (failed) => {
        queryClient.invalidateQueries({ queryKey: getCalendarEventControllerFindQueryKey() })
        onSaved()
        if (failed.length) return t('agenda:toasts.form.filesFailed', { files: failed.join(', ') })

        return event ? t('agenda:toasts.form.updateSuccess') : t('agenda:toasts.form.createSuccess')
      },
      error: (error: AxiosError<ApiErrorResponse>) =>
        getErrorMessageFromRequest(error, t('agenda:toasts.form.error')),
    })
  }

  return {
    form,
    draft,
    isSubmitting: creating || updating,
    onSubmit: form.handleSubmit(onSubmit),
  }
}
