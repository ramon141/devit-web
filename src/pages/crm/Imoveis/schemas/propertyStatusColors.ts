import { getChipColor } from '@/shared/constants/ui/chipColors'

// Cores de cada situação do imóvel, compartilhadas entre tabela e card
export function getPropertyStatusColor(status?: string | null) {
  return getChipColor(status)
}
