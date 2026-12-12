import { useTranslation } from 'react-i18next'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import SelectField from '@/components/fields/SelectField'
import { useMarketingSenderControllerSenders } from '@/api/generated/api'
import { SENDER_OFFICES, type SenderOffice } from '@/shared/constants/domain/senderOffice'

type SenderOfficeFieldProps = {
  value: SenderOffice | ''
  onChange: (value: SenderOffice | '') => void
}

// Escritório cujo endereço aparece como remetente do e-mail
function SenderOfficeField({ value, onChange }: SenderOfficeFieldProps) {
  const { t } = useTranslation('common')
  const { data: senders } = useMarketingSenderControllerSenders()
  const options = SENDER_OFFICES.map((office) => {
    const name = t(`senderOffice.${office}`)
    const email = senders?.find((sender) => sender.office === office)?.email

    return { value: office, label: email ? `${name} (${email})` : name }
  })

  return (
    <FormFieldWrapper label={t('senderOffice.label')}>
      <SelectField
        value={value}
        onValueChange={(next) => onChange(SENDER_OFFICES.find((office) => office === next) ?? '')}
        options={options}
        placeholder={t('senderOffice.default')}
      />
    </FormFieldWrapper>
  )
}

export default SenderOfficeField
