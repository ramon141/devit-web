// Cores padrão dos ícones de ação (ver, editar, excluir...) usadas em todo o sistema.
// Passe no atributo `color` do ícone do lucide: <PencilIcon color={ACTION_COLORS.edit} />
// Nos itens do ActionsMenu use a propriedade `color`.
export const ACTION_COLORS = {
  view: '#2563eb',
  edit: '#d97706',
  delete: '#dc2626',
  share: '#0284c7',
  duplicate: '#0d9488',
} as const

export type ActionKind = keyof typeof ACTION_COLORS
