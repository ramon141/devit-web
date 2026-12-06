import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslation } from 'react-i18next'
import ModalRegister from '@/components/feedback/ModalRegister'
import FormModalFooter from '@/components/form/FormModalFooter'
import { Textarea } from '@/components/ui/form/textarea'
import { waitlistNoteSchema, type WaitlistNoteValues } from '../../schemas/waitlistSchemas'

type WaitlistNoteModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialNotes: string
  onSubmit: (notes: string) => void
}

function WaitlistNoteModal({ open, onOpenChange, initialNotes, onSubmit }: WaitlistNoteModalProps) {
  const { t } = useTranslation('imoveis')

  const { register, handleSubmit, reset } = useForm<WaitlistNoteValues>({
    resolver: zodResolver(waitlistNoteSchema),
    defaultValues: { notes: initialNotes },
  })

  // Cada vez que abre para uma entrada diferente, recarrega a observação dela
  useEffect(() => {
    if (open) reset({ notes: initialNotes })
  }, [open, initialNotes, reset])

  return (
    <ModalRegister open={open} onOpenChange={onOpenChange} title={t('scheda.waitlistTab.editNoteTitle')}>
      <form onSubmit={handleSubmit((values) => onSubmit(values.notes))} className="grid w-full gap-4">
        <Textarea rows={4} placeholder={t('scheda.waitlistTab.notesPlaceholder')} {...register('notes')} />

        <FormModalFooter onCancel={() => onOpenChange(false)} />
      </form>
    </ModalRegister>
  )
}

export default WaitlistNoteModal
