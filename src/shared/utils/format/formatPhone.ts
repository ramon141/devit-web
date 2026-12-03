const MAX_DIGITS = 15

// Máscara de telefone enquanto o usuário digita: "333 1234567" ou "+39 333 1234567"
export function formatPhone(value: string): string {
  const hasPlus = value.trimStart().startsWith('+')
  const digits = value.replace(/\D/g, '').slice(0, MAX_DIGITS)

  if (!digits) return hasPlus ? '+' : ''

  const countryCode = hasPlus ? `+${digits.slice(0, 2)}` : ''
  const national = hasPlus ? digits.slice(2) : digits

  return [countryCode, national.slice(0, 3), national.slice(3)].filter(Boolean).join(' ')
}

// Valor guardado no banco: só dígitos e o "+" inicial, sem espaços
export function normalizePhone(value: string): string {
  const hasPlus = value.trimStart().startsWith('+')

  return `${hasPlus ? '+' : ''}${value.replace(/\D/g, '')}`
}
