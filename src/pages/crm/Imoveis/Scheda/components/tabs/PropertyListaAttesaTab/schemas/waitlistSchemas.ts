import { z } from 'zod'
import type { TFunction } from 'i18next'

const NOTES_MAX_LENGTH = 1000

export function createWaitlistAddSchema(t: TFunction<'imoveis'>) {
  return z.object({
    subject: z.string().min(1, t('scheda.waitlistTab.subjectRequired')),
    notes: z.string().max(NOTES_MAX_LENGTH),
  })
}

export const waitlistNoteSchema = z.object({
  notes: z.string().max(NOTES_MAX_LENGTH),
})

export type WaitlistAddValues = z.infer<ReturnType<typeof createWaitlistAddSchema>>
export type WaitlistNoteValues = z.infer<typeof waitlistNoteSchema>
