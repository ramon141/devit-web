import type { LucideIcon } from 'lucide-react'
import { getChipColor } from '@/shared/constants/ui/chipColors'

// Acrescenta o ícone de cada opção de um select
export function withIcons<T extends { value: string }>(
  options: T[],
  icons: Record<string, LucideIcon>,
) {
  return options.map((option) => ({ ...option, icon: icons[option.value] }))
}

// Acrescenta a bolinha com a mesma cor usada nos chips do sistema
export function withStatusDots<T extends { value: string }>(options: T[]) {
  return options.map((option) => ({ ...option, dotClassName: getChipColor(option.value).dot }))
}
