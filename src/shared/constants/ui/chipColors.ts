// Cores dos chips do sistema. Uma chave (status, papel, ação...) tem UMA cor só:
// o mesmo nome em telas diferentes sempre aparece com a mesma cor.

type Tone = { badge: string; dot: string }

const TONES = {
  emerald: { badge: 'bg-emerald-100 text-emerald-800', dot: 'bg-emerald-500' },
  teal: { badge: 'bg-teal-100 text-teal-800', dot: 'bg-teal-500' },
  red: { badge: 'bg-red-100 text-red-800', dot: 'bg-red-500' },
  rose: { badge: 'bg-rose-100 text-rose-800', dot: 'bg-rose-500' },
  amber: { badge: 'bg-amber-100 text-amber-800', dot: 'bg-amber-500' },
  orange: { badge: 'bg-orange-100 text-orange-800', dot: 'bg-orange-500' },
  sky: { badge: 'bg-sky-100 text-sky-800', dot: 'bg-sky-500' },
  blue: { badge: 'bg-blue-100 text-blue-800', dot: 'bg-blue-500' },
  indigo: { badge: 'bg-indigo-100 text-indigo-800', dot: 'bg-indigo-500' },
  violet: { badge: 'bg-violet-100 text-violet-800', dot: 'bg-violet-500' },
  zinc: { badge: 'bg-zinc-100 text-zinc-700', dot: 'bg-zinc-400' },
} as const satisfies Record<string, Tone>

type ToneName = keyof typeof TONES

const CHIP_TONES: Record<string, ToneName> = {
  // situação do imóvel
  available: 'emerald',
  reserved: 'amber',
  simulated_negotiation: 'violet',
  rented: 'sky',
  sold: 'blue',
  unavailable: 'zinc',
  expired: 'red',
  to_republish: 'orange',
  // ativo / inativo
  active: 'emerald',
  inactive: 'zinc',
  // contrato, venda e proposta
  terminated: 'orange',
  closed: 'zinc',
  negotiating: 'amber',
  canceled: 'red',
  received: 'sky',
  accepted: 'emerald',
  rejected: 'red',
  yes: 'emerald',
  no: 'zinc',
  // papel da pessoa / vínculo com o imóvel
  owner: 'indigo',
  landlord: 'indigo',
  tenant: 'sky',
  buyer: 'emerald',
  seller: 'blue',
  guarantor: 'amber',
  contact: 'zinc',
  supplier: 'rose',
  proposal: 'violet',
  // nível de acesso do usuário
  admin: 'violet',
  broker: 'sky',
  // comunicação
  pending: 'amber',
  scheduled: 'amber',
  late: 'orange',
  sent: 'sky',
  delivered: 'teal',
  read: 'emerald',
  clicked: 'violet',
  failed: 'red',
  email: 'indigo',
  whatsapp: 'emerald',
  // log de auditoria
  create: 'emerald',
  update: 'amber',
  delete: 'red',
  login: 'sky',
  logout: 'zinc',
  export: 'violet',
  // feedback do cliente
  preference: 'indigo',
  request: 'sky',
  visit_feedback: 'violet',
  office_visit: 'amber',
  // finalidade
  rent: 'sky',
  sale: 'blue',
  rent_or_sale: 'indigo',
}

export function getChipColor(key?: string | null): Tone {
  return TONES[(key && CHIP_TONES[key]) || 'zinc']
}
