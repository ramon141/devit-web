import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslation } from 'react-i18next'
import ModalRegister from '@/components/feedback/ModalRegister'
import SearchableSelect from '@/components/fields/SearchableSelect'
import FormModalFooter from '@/components/form/FormModalFooter'
import { Label } from '@/components/ui/form/label'
import { Textarea } from '@/components/ui/form/textarea'
import { useWaitlistSubjectOptions } from '../../hooks/useWaitlistSubjectOptions'
import { createWaitlistAddSchema, type WaitlistAddValues } from '../../schemas/waitlistSchemas'
import type { WaitlistSubjectOption, WaitlistSubjectRef } from '../../types'

type WaitlistAddModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  takenKeys: string[]
  onSubmit: (subject: WaitlistSubjectRef, notes: string) => void
}

const DEFAULT_VALUES: WaitlistAddValues = { subject: '', notes: '' }

function WaitlistAddModal({ open, onOpenChange, takenKeys, onSubmit }: WaitlistAddModalProps) {
  const { t } = useTranslation('imoveis')
  const { options, isLoading, setSearch } = useWaitlistSubjectOptions(takenKeys)
  // A busca é zerada ao fechar o seletor e a lista volta ao padrão; por isso a opção escolhida
  // fica guardada aqui, senão ela some das opções e o envio não encontra mais quem foi escolhido
  const [chosen, setChosen] = useState<WaitlistSubjectOption | null>(null)

  const selectableOptions =
    chosen && !options.some((option) => option.value === chosen.value) ? [chosen, ...options] : options

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<WaitlistAddValues>({
    resolver: zodResolver(createWaitlistAddSchema(t)),
    defaultValues: DEFAULT_VALUES,
  })

  function handleClose(next: boolean) {
    if (!next) {
      reset(DEFAULT_VALUES)
      setChosen(null)
    }

    onOpenChange(next)
  }

  function handleSubjectChange(value: string, onChange: (value: string) => void) {
    setChosen(selectableOptions.find((option) => option.value === value) ?? null)
    onChange(value)
  }

  function submit(values: WaitlistAddValues) {
    if (!chosen || chosen.value !== values.subject) return

    onSubmit(chosen.ref, values.notes)
    reset(DEFAULT_VALUES)
    setChosen(null)
  }

  return (
    <ModalRegister open={open} onOpenChange={handleClose} title={t('scheda.waitlistTab.modalTitle')}>
      <form onSubmit={handleSubmit(submit)} className="grid w-full gap-4">
        <Controller
          control={control}
          name="subject"
          render={({ field }) => (
            <SearchableSelect
              label={t('scheda.waitlistTab.subjectLabel')}
              value={field.value}
              onValueChange={(value) => handleSubjectChange(value, field.onChange)}
              options={selectableOptions}
              placeholder={t('scheda.waitlistTab.subjectPlaceholder')}
              searchPlaceholder={t('scheda.waitlistTab.subjectSearch')}
              emptyText={t('scheda.waitlistTab.subjectEmpty')}
              onSearchChange={setSearch}
              isLoading={isLoading}
              error={errors.subject?.message}
            />
          )}
        />

        <div className="grid gap-1">
          <Label htmlFor="waitlist-notes">{t('scheda.waitlistTab.notesLabel')}</Label>
          <Textarea
            id="waitlist-notes"
            rows={3}
            placeholder={t('scheda.waitlistTab.notesPlaceholder')}
            {...register('notes')}
          />
        </div>

        <FormModalFooter
          onCancel={() => handleClose(false)}
          submitLabel={t('scheda.waitlistTab.submit')}
        />
      </form>
    </ModalRegister>
  )
}

export default WaitlistAddModal
