import { Controller, type UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { BellRingIcon } from 'lucide-react'
import { Switch } from '@/components/ui/form/switch'
import FormSection from '@/components/form/FormSection'
import type { PersonFormValues } from '@/pages/crm/Clientes/schemas/personSchema'
import { toggleBoxClass } from '@/shared/lib/toggleBox'

type PersonConsentSectionProps = {
  form: UseFormReturn<PersonFormValues>
}

const CONSENT_FIELDS = [
  { name: 'consentEmail', labelKey: 'personFormFields.consentEmail' },
  { name: 'consentWhatsapp', labelKey: 'personFormFields.consentWhatsapp' },
] as const

// Consentimento de comunicação por canal (sincronizado com os opt-outs do Marketing)
function PersonConsentSection({ form }: PersonConsentSectionProps) {
  const { t } = useTranslation('clientes')
  const { control } = form

  return (
    <FormSection icon={BellRingIcon} title={t('personFormSections.consent')}>
      {CONSENT_FIELDS.map(({ name, labelKey }) => (
        <div key={name} id={`modal-field-${name}`}>
          <Controller
            control={control}
            name={name}
            render={({ field }) => (
              <label className={toggleBoxClass}>
                <Switch checked={field.value} onCheckedChange={field.onChange} />
                {t(labelKey)}
              </label>
            )}
          />
        </div>
      ))}
    </FormSection>
  )
}

export default PersonConsentSection
