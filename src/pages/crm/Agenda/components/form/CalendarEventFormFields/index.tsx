import { toggleBoxEndClass } from '@/shared/lib/toggleBox'
import { Controller, useFormState, useWatch, type UseFormReturn } from 'react-hook-form'
import FieldHint from '@/components/form/FieldHint'
import { CalendarEventReminder, CalendarEventRecurrence } from '@/api/generated/models'
import { useTranslation } from 'react-i18next'
import { Input } from '@/components/ui/form/input'
import { Textarea } from '@/components/ui/form/textarea'
import { Switch } from '@/components/ui/form/switch'
import { useUserControllerFind } from '@/api/generated/api'
import { formatBroker } from '@/shared/utils/format/formatBroker'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import SelectField from '@/components/fields/SelectField'
import { LeadSelect, PersonSelect } from '@/components/fields/RemoteSelects'
import { PersonRole } from '@/api/generated/models'
import {
  getEventTypeOptions,
  getConfirmationStatusOptions,
  getReminderOptions,
  getRecurrenceOptions,
  getEventOriginOptions,
  getBackgroundColorOptions,
  type CalendarEventFormValues,
} from '@/pages/crm/Agenda/schemas/calendarEventSchema'
import { cn } from '@/shared/lib/utils'
import EventTypeHint from '@/pages/crm/Agenda/components/view/EventTypeHint'
import CalendarEventTimeFields from '@/pages/crm/Agenda/components/form/CalendarEventTimeFields'

type CalendarEventFormFieldsProps = {
  form: UseFormReturn<CalendarEventFormValues>
}

function CalendarEventFormFields({ form }: CalendarEventFormFieldsProps) {
  const { t } = useTranslation('agenda')
  const { register, control, watch, setValue } = form
  const { errors } = useFormState({ control })

  const eventTypeOptions = getEventTypeOptions(t)
  const confirmationStatusOptions = getConfirmationStatusOptions(t)
  const reminderOptions = getReminderOptions(t)
  const recurrenceOptions = getRecurrenceOptions(t)
  const backgroundColorOptions = getBackgroundColorOptions(t)
  const originOptions = getEventOriginOptions(t)

  const { data: users } = useUserControllerFind({ filter: { order: ['fullName ASC'] } })
  const brokers = (users ?? []).flatMap((user) =>
    user.id && user.accessLevel === 'broker' && user.active !== false
      ? [{ value: user.id, label: formatBroker(user), color: user.calendarColor ?? undefined }]
      : [],
  )

  const isAllDay = useWatch({ control, name: 'allDay' })
  const reminder = watch('reminder')
  const recurrence = watch('recurrence')

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <FormFieldWrapper id="modal-field-title" label={t('agenda:formFields.title')} required error={errors.title?.message}>
          <Input {...register('title')} placeholder={t('agenda:formFields.titlePlaceholder')} />
        </FormFieldWrapper>
      </div>

      <FormFieldWrapper id="modal-field-type" label={t('agenda:formFields.type')} hint={<EventTypeHint />} required error={errors.type?.message}>
        <Controller
          control={control}
          name="type"
          render={({ field }) => (
            <SelectField value={field.value} onValueChange={field.onChange} options={eventTypeOptions} />
          )}
        />
      </FormFieldWrapper>

      <FormFieldWrapper id="modal-field-place" label={t('agenda:formFields.place')} error={errors.place?.message}>
        <Input {...register('place')} placeholder={t('agenda:formFields.placePlaceholder')} />
      </FormFieldWrapper>

      <FormFieldWrapper
        id="modal-field-keysLocation"
        label={t('agenda:formFields.keysLocation')}
        error={errors.keysLocation?.message}
      >
        <Input
          {...register('keysLocation')}
          placeholder={t('agenda:formFields.keysLocationPlaceholder')}
        />
      </FormFieldWrapper>

      <FormFieldWrapper
        id="modal-field-origin"
        label={t('agenda:formFields.origin')}
        hint={t('agenda:formFields.originHint')}
        error={errors.origin?.message}
      >
        <Controller
          control={control}
          name="origin"
          render={({ field }) => (
            <SelectField
              value={field.value}
              onValueChange={field.onChange}
              options={originOptions}
              placeholder={t('agenda:formFields.originPlaceholder')}
            />
          )}
        />
      </FormFieldWrapper>

      <FormFieldWrapper id="modal-field-date" label={t('agenda:formFields.date')} required error={errors.startDate?.message}>
        <Input {...register('startDate')} type="date" />
      </FormFieldWrapper>

      <Controller
        control={control}
        name="allDay"
        render={({ field }) => (
          <label
            id="modal-field-allDay"
            className={toggleBoxEndClass}
          >
            <Switch checked={field.value} onCheckedChange={field.onChange} />
            {t('agenda:formFields.allDay')}
          </label>
        )}
      />

      {!isAllDay && <CalendarEventTimeFields form={form} />}

      <FormFieldWrapper id="modal-field-client" label={t('agenda:formFields.client')} error={errors.leadId?.message}>
        <Controller
          control={control}
          name="leadId"
          render={({ field }) => (
            <LeadSelect
              value={field.value}
              onValueChange={field.onChange}
              placeholder={t('agenda:formFields.clientPlaceholder')}
              searchPlaceholder={t('agenda:formFields.clientSearchPlaceholder')}
            />
          )}
        />
      </FormFieldWrapper>

      <FormFieldWrapper
        id="modal-field-broker"
        label={t('agenda:formFields.broker')}
        hint={t('agenda:formFields.brokerHint')}
        error={errors.brokerId?.message}
      >
        <Controller
          control={control}
          name="brokerId"
          render={({ field }) => (
            <SelectField
              value={field.value}
              onValueChange={(value) => {
                field.onChange(value)
                const color = brokers.find((broker) => broker.value === value)?.color

                if (color) setValue('backgroundColor', color)
              }}
              options={brokers}
              placeholder={t('agenda:formFields.brokerPlaceholder')}
            />
          )}
        />
      </FormFieldWrapper>

      <FormFieldWrapper id="modal-field-owner" label={t('agenda:formFields.owner')} error={errors.ownerId?.message}>
        <Controller
          control={control}
          name="ownerId"
          render={({ field }) => (
            <PersonSelect
              role={PersonRole.owner}
              value={field.value}
              onValueChange={field.onChange}
              placeholder={t('agenda:formFields.ownerPlaceholder')}
              searchPlaceholder={t('agenda:formFields.ownerSearchPlaceholder')}
            />
          )}
        />
      </FormFieldWrapper>

      <FormFieldWrapper
        id="modal-field-confirmationStatus"
        label={t('agenda:formFields.confirmationStatus')}
        required
        error={errors.confirmationStatus?.message}
      >
        <Controller
          control={control}
          name="confirmationStatus"
          render={({ field }) => (
            <SelectField
              value={field.value}
              onValueChange={field.onChange}
              options={confirmationStatusOptions}
            />
          )}
        />
      </FormFieldWrapper>

      <FormFieldWrapper id="modal-field-reminder" label={t('agenda:formFields.reminder')} required error={errors.reminder?.message}>
        <Controller
          control={control}
          name="reminder"
          render={({ field }) => (
            <SelectField value={field.value} onValueChange={field.onChange} options={reminderOptions} />
          )}
        />

        {reminder !== CalendarEventReminder.none && (
          <FieldHint>{t('agenda:hints.reminder')}</FieldHint>
        )}
      </FormFieldWrapper>

      <FormFieldWrapper
        id="modal-field-recurrence"
        label={t('agenda:formFields.recurrence')}
        required
        error={errors.recurrence?.message}
      >
        <Controller
          control={control}
          name="recurrence"
          render={({ field }) => (
            <SelectField value={field.value} onValueChange={field.onChange} options={recurrenceOptions} />
          )}
        />

        {recurrence !== CalendarEventRecurrence.none && (
          <FieldHint>{t('agenda:hints.recurrence')}</FieldHint>
        )}
      </FormFieldWrapper>

      <Controller
        control={control}
        name="backgroundColor"
        render={({ field }) => (
          <div id="modal-field-eventColor" className="grid gap-1.5">
            <span className="text-sm font-medium">{t('agenda:formFields.eventColor')}</span>
            <div className="flex flex-wrap items-center gap-2">
              {backgroundColorOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  aria-label={option.label}
                  onClick={() => field.onChange(option.value)}
                  className={cn(
                    'size-6 rounded-full ring-2 ring-offset-2 ring-offset-background',
                    field.value === option.value ? 'ring-foreground' : 'ring-transparent'
                  )}
                  style={{ backgroundColor: option.value }}
                />
              ))}
            </div>
          </div>
        )}
      />

      <Controller
        control={control}
        name="private"
        render={({ field }) => (
          <label id="modal-field-privateEvent" className={toggleBoxEndClass}>
            <Switch checked={field.value} onCheckedChange={field.onChange} />
            {t('agenda:formFields.privateEvent')}
          </label>
        )}
      />

      <div className="sm:col-span-2">
        <FormFieldWrapper id="modal-field-description" label={t('agenda:formFields.description')} error={errors.description?.message}>
          <Textarea {...register('description')} rows={3} />
        </FormFieldWrapper>
      </div>
    </div>
  )
}

export default CalendarEventFormFields
