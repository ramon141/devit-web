import {
  AlarmClockIcon,
  ArrowRightLeftIcon,
  BadgeEuroIcon,
  BanknoteIcon,
  BotMessageSquareIcon,
  BriefcaseIcon,
  BuildingIcon,
  CalculatorIcon,
  CalendarClockIcon,
  CalendarIcon,
  CircleEllipsisIcon,
  ClipboardListIcon,
  DoorOpenIcon,
  FilePenLineIcon,
  FileSignatureIcon,
  FileTextIcon,
  FootprintsIcon,
  GlobeIcon,
  HandshakeIcon,
  HeartIcon,
  HomeIcon,
  KeyRoundIcon,
  LandmarkIcon,
  LayoutGridIcon,
  MegaphoneIcon,
  MessageSquareIcon,
  PercentIcon,
  PhoneCallIcon,
  PhoneIcon,
  PhoneOutgoingIcon,
  RefreshCwIcon,
  SearchIcon,
  Share2Icon,
  StampIcon,
  StoreIcon,
  TagIcon,
  UserIcon,
  UsersIcon,
  WifiIcon,
  type LucideIcon,
} from 'lucide-react'

// Ícones das opções de select, indexados pelo valor de cada opção

export const EVENT_TYPE_ICONS: Record<string, LucideIcon> = {
  acquisition: HandshakeIcon,
  appointment: FileSignatureIcon,
  generic_appointment: CalendarIcon,
  sale_preliminary: FilePenLineIcon,
  property_viewing: HomeIcon,
  call_scheduled: PhoneOutgoingIcon,
  call_completed: PhoneCallIcon,
  rental_proposal: KeyRoundIcon,
  purchase_proposal: BadgeEuroIcon,
  final_deed: StampIcon,
  management: BriefcaseIcon,
  valuation: CalculatorIcon,
  expiry: AlarmClockIcon,
  sale: TagIcon,
}

export const LEAD_SOURCE_ICONS: Record<string, LucideIcon> = {
  portal: LayoutGridIcon,
  site: GlobeIcon,
  phone: PhoneIcon,
  referral: UsersIcon,
  social_media: Share2Icon,
  walk_in: FootprintsIcon,
  whatsapp_chatbot: BotMessageSquareIcon,
  showcase: StoreIcon,
  internet: WifiIcon,
  other: CircleEllipsisIcon,
}

export const FEEDBACK_TYPE_ICONS: Record<string, LucideIcon> = {
  preference: HeartIcon,
  request: ClipboardListIcon,
  visit_feedback: MessageSquareIcon,
  office_visit: DoorOpenIcon,
}

export const PAYMENT_METHOD_ICONS: Record<string, LucideIcon> = {
  cash: BanknoteIcon,
  financed: LandmarkIcon,
  direct_installments: CalendarClockIcon,
  exchange: ArrowRightLeftIcon,
  other: CircleEllipsisIcon,
}

export const ACQUISITION_SOURCE_ICONS: Record<string, LucideIcon> = {
  listing: MegaphoneIcon,
  social_media: Share2Icon,
  referral: UsersIcon,
  other: CircleEllipsisIcon,
}

export const PERSON_TYPE_ICONS: Record<string, LucideIcon> = {
  individual: UserIcon,
  legal_entity: BuildingIcon,
}

export const REQUEST_TYPE_ICONS: Record<string, LucideIcon> = {
  search: SearchIcon,
  valuation: CalculatorIcon,
  contact: PhoneIcon,
}

export const TEMPLATE_CATEGORY_ICONS: Record<string, LucideIcon> = {
  promozione: PercentIcon,
  aggiornamento: RefreshCwIcon,
  generico: FileTextIcon,
}

export const PURPOSE_ICONS: Record<string, LucideIcon> = {
  sale: TagIcon,
  rent: KeyRoundIcon,
  rent_or_sale: ArrowRightLeftIcon,
}
