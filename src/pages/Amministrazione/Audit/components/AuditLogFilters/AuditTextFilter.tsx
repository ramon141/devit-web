import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import { Input } from '@/components/ui/form/input'

type AuditTextFilterProps = {
  id: string
  label: string
  value: string
  error?: string
  onChange: (value: string) => void
}

function AuditTextFilter({ id, label, value, error, onChange }: AuditTextFilterProps) {
  return (
    <FormFieldWrapper id={id} label={label} htmlFor={`${id}-input`}>
      <Input
        id={`${id}-input`}
        value={value}
        aria-invalid={Boolean(error)}
        onChange={(event) => onChange(event.target.value)}
      />

      {error && <p className="text-xs text-destructive">{error}</p>}
    </FormFieldWrapper>
  )
}

export default AuditTextFilter
