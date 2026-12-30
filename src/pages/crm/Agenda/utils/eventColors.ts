import type { CalendarEventWithRelations } from '@/api/generated/models'

const userColors = [
  '#2563eb',
  '#16a34a',
  '#dc2626',
  '#d97706',
  '#7c3aed',
  '#0891b2',
  '#db2777',
  '#65a30d',
  '#4f46e5',
  '#0d9488',
]

export const confirmationColors: Record<string, string> = {
  pending: '#9ca3af',
  confirmed: '#22c55e',
  cancelled: '#ef4444',
}

// ponytail: hash do id → cor fixa por usuário; colisões possíveis com >10 usuários
export function getUserColor(userId: string | null | undefined) {
  if (!userId) return 'var(--muted-foreground)'

  let hash = 0
  for (const char of userId) hash = (hash * 31 + char.charCodeAt(0)) >>> 0

  return userColors[hash % userColors.length]
}

export function getEventColor(event: CalendarEventWithRelations) {
  return event.backgroundColor || confirmationColors[event.confirmationStatus ?? 'pending']
}

// quem atende o compromisso: o corretor escolhido ou, sem ele, quem criou
export function getEventUser(event: CalendarEventWithRelations) {
  return event.broker ?? event.createdBy
}

// texto escuro em fundos claros (amarelo, rosa) e branco nos demais
export function getReadableTextColor(hex: string) {
  const [red = 0, green = 0, blue = 0] = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16))
  const brightness = (red * 299 + green * 587 + blue * 114) / 1000

  return brightness > 150 ? '#14171a' : '#ffffff'
}
