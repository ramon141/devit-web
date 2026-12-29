// Cores padrão dos ícones de ação (ver, editar, excluir...) usadas em todo o sistema.
// Passe no atributo `color` do ícone do lucide: <PencilIcon color={ACTION_COLORS.edit} />
// Nos itens do ActionsMenu use a propriedade `color`.
export const ACTION_COLORS = {
  view: '#2563eb',
  edit: '#64748b',
  delete: '#e5656b',
  share: '#0284c7',
  duplicate: '#0d9488',
} as const

export type ActionKind = keyof typeof ACTION_COLORS
