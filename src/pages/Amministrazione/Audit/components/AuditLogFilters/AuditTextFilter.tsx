import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import { Input } from '@/components/ui/form/input'

type AuditTextFilterProps = {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
}

function AuditTextFilter({ id, label, value, onChange }: AuditTextFilterProps) {
  return (
    <FormFieldWrapper id={id} label={label} htmlFor={`${id}-input`}>
      <Input id={`${id}-input`} value={value} onChange={(event) => onChange(event.target.value)} />
    </FormFieldWrapper>
  )
}

export default AuditTextFilter
