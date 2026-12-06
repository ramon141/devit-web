import type { UseFormReturn } from 'react-hook-form'
import type { PersonFormValues } from '@/pages/crm/Clientes/schemas/personSchema'
import PersonIdentitySection from '@/pages/crm/Clientes/components/PersonFormFields/components/PersonIdentitySection'
import PersonContactSection from '@/pages/crm/Clientes/components/PersonFormFields/components/PersonContactSection'
import PersonDocumentSection from '@/pages/crm/Clientes/components/PersonFormFields/components/PersonDocumentSection'
import PersonOriginSection from '@/pages/crm/Clientes/components/PersonFormFields/components/PersonOriginSection'
import PersonAddressSection from '@/pages/crm/Clientes/components/PersonFormFields/components/PersonAddressSection'
import PersonConsentSection from '@/pages/crm/Clientes/components/PersonFormFields/components/PersonConsentSection'
import PersonExtraSection from '@/pages/crm/Clientes/components/PersonFormFields/components/PersonExtraSection'

type PersonFormFieldsProps = {
  form: UseFormReturn<PersonFormValues>
}

// Formulário de cliente dividido em seções
function PersonFormFields({ form }: PersonFormFieldsProps) {
  return (
    <div className="grid gap-4">
      <PersonIdentitySection form={form} />
      <PersonContactSection form={form} />
      <PersonDocumentSection form={form} />
      <PersonOriginSection form={form} />
      <PersonAddressSection form={form} />
      <PersonConsentSection form={form} />
      <PersonExtraSection form={form} />
    </div>
  )
}

export default PersonFormFields
