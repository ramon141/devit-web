import { getChipColor } from '@/shared/constants/ui/chipColors'

// Cores de cada papel da pessoa, compartilhadas entre a tabela e o select
export function getPersonRoleColor(role?: string | null) {
  return getChipColor(role)
}
