import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import ModalRegister from '@/components/feedback/ModalRegister'
import FormModalFooter from '@/components/form/FormModalFooter'
import type { Person, PersonWithRelations } from '@/api/generated/models'
import {
  usePersonForm,
  personToFormValues,
  emptyPersonValues,
} from '@/pages/crm/Clientes/hooks/usePersonForm'
import PersonFormFields from '@/pages/crm/Clientes/components/PersonFormFields'

type PersonFormModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  person?: PersonWithRelations | null
  onCreated?: (created: Person) => void
}

function PersonFormModal({ open, onOpenChange, person, onCreated }: PersonFormModalProps) {
  const { t } = useTranslation('clientes')
  const { form, isSubmitting, onSubmit } = usePersonForm({
    person,
    onSaved: () => onOpenChange(false),
    onCreated,
  })

  useEffect(() => {
    // o modal fica montado entre aberturas; sem isso, reabrir
    // "Nuovo cliente" depois de "Annulla" mostrava os dados digitados antes
    if (open) form.reset(person ? personToFormValues(person) : emptyPersonValues)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  return (
    <ModalRegister
      open={open}
      onOpenChange={onOpenChange}
      title={person ? t('personFormModal.editTitle') : t('personFormModal.newTitle')}
      description={t('personFormModal.description')}
    >
      <form noValidate id="modal-clienti-form" onSubmit={onSubmit} className="grid gap-4">
        <PersonFormFields form={form} />

        <FormModalFooter
          id="modal-btn-actions"
          onCancel={() => onOpenChange(false)}
          isSubmitting={isSubmitting}
          className="sticky bottom-0 -mx-4 -mb-4 border-t bg-popover/90 px-4 py-3 backdrop-blur"
        />
      </form>
    </ModalRegister>
  )
}

export default PersonFormModal
