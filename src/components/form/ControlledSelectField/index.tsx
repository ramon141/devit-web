import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import SelectField, { type SelectFieldOption } from '@/components/fields/SelectField'

type ControlledSelectFieldProps<TFieldValues extends FieldValues> = {
  control: Control<TFieldValues>
  name: Path<TFieldValues>
  label: string
  hint?: string
  options: SelectFieldOption[]
  required?: boolean
  placeholder?: string
  disabled?: boolean
  error?: string
  id?: string
  siteField?: string
}

function ControlledSelectField<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  hint,
  options,
  required,
  placeholder,
  disabled,
  error,
  id,
  siteField,
}: ControlledSelectFieldProps<TFieldValues>) {
  return (
    <FormFieldWrapper id={id} label={label} hint={hint} required={required} error={error} siteField={siteField}>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <SelectField
            value={field.value as string}
            onValueChange={field.onChange}
            options={options}
            placeholder={placeholder}
            disabled={disabled}
          />
        )}
      />
    </FormFieldWrapper>
  )
}

export default ControlledSelectField
