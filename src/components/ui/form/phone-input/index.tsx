import * as React from 'react'

import { Input } from '@/components/ui/form/input'
import { formatPhone } from '@/shared/utils/format/formatPhone'

// Campo de telefone com máscara ("333 1234567" ou "+39 333 1234567"). Ajusta o valor no próprio
// evento, então funciona tanto com register() do react-hook-form quanto controlado
function PhoneInput({ onChange, ...props }: Omit<React.ComponentProps<'input'>, 'type'>) {
  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    event.target.value = formatPhone(event.target.value)
    onChange?.(event)
  }

  return <Input {...props} type="tel" inputMode="tel" autoComplete="tel" onChange={handleChange} />
}

export { PhoneInput }
