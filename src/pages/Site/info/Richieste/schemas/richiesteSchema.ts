import { z } from 'zod'
import type { TFunction } from 'i18next'

const MESSAGE_MAX_LENGTH = 5000

export function createRichiesteSchema(t: TFunction<'site'>) {
  return z
    .object({
      requestType: z.enum(['search', 'valuation']),
      desiredCity: z.string().min(2, t('richiesteSchema.desiredCityMin')),
      maxBudget: z.string().optional(),
      name: z.string().min(2, t('richiesteSchema.nameMin')),
      email: z.string().email(t('richiesteSchema.emailInvalid')),
      phone: z.string().min(6, t('richiesteSchema.phoneMin')),
      message: z
        .string()
        .min(5, t('richiesteSchema.messageMin'))
        .max(MESSAGE_MAX_LENGTH, t('richiesteSchema.messageMax')),
      acceptTerms: z.boolean().refine((value) => value, {
        message: t('richiesteSchema.acceptTerms'),
      }),
    })
    .superRefine((values, ctx) => {
      if (values.requestType !== 'search' || !values.maxBudget) return

      const budget = Number(values.maxBudget)

      if (!Number.isFinite(budget) || budget <= 0) {
        ctx.addIssue({
          code: 'custom',
          path: ['maxBudget'],
          message: t('richiesteSchema.maxBudgetInvalid'),
        })
      }
    })
}

export type RichiesteFormValues = z.infer<ReturnType<typeof createRichiesteSchema>>
