export const SENDER_OFFICES = ['naples', 'portici'] as const

export type SenderOffice = (typeof SENDER_OFFICES)[number]
