import type { Person } from '@/api/generated/models'
import { usePersonForm } from '@/pages/crm/Clientes/hooks/usePersonForm'
import PersonFormFields from '@/pages/crm/Clientes/components/PersonFormFields'

// O botão de salvar fica na barra lateral e submete este formulário pelo id
export const SCHEDA_DATI_FORM_ID = 'cliente-scheda-dati-form'

type SchedaDatiProps = {
  person: Person
}

function SchedaDati({ person }: SchedaDatiProps) {
  const { form, onSubmit } = usePersonForm({ person, onSaved: () => {} })

  return (
    <form id={SCHEDA_DATI_FORM_ID} noValidate onSubmit={onSubmit} className="grid gap-4">
      <PersonFormFields form={form} />
    </form>
  )
}

export default SchedaDati
