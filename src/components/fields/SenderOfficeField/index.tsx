import { useTranslation } from 'react-i18next'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import SelectField from '@/components/fields/SelectField'
import { SENDER_OFFICES, type SenderOffice } from '@/shared/constants/domain/senderOffice'

type SenderOfficeFieldProps = {
  value: SenderOffice | ''
  onChange: (value: SenderOffice | '') => void
}

// Escritório cujo endereço aparece como remetente do e-mail
function SenderOfficeField({ value, onChange }: SenderOfficeFieldProps) {
  const { t } = useTranslation('common')
  const options = SENDER_OFFICES.map((office) => ({ value: office, label: t(`senderOffice.${office}`) }))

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
