import { z } from 'zod'
import type { TFunction } from 'i18next'
import { RentalContractSituation } from '@/api/generated/models'
import { withStatusDots } from '@/shared/utils/convert/optionDecorators'

export function getRentalSituationOptions(t: TFunction) {
  return withStatusDots(
    [
      { value: RentalContractSituation.active, label: t('operazioni:locazioni.schema.situationActive') },
      {
        value: RentalContractSituation.terminated,
        label: t('operazioni:locazioni.schema.situationTerminated'),
      },
      { value: RentalContractSituation.closed, label: t('operazioni:locazioni.schema.situationClosed') },
    ]
  )
}

export function createRentalContractSchema(t: TFunction) {
  return z
    .object({
      number: z.string().min(1, t('operazioni:locazioni.schema.numberRequired')),
      propertyId: z.string().min(1, t('operazioni:locazioni.schema.propertyRequired')),
      tenantId: z.string().min(1, t('operazioni:locazioni.schema.tenantRequired')),
      ownerId: z.string().min(1, t('operazioni:locazioni.schema.ownerRequired')),
      startDate: z.string().min(1, t('operazioni:locazioni.schema.startDateRequired')),
      endDate: z.string().optional(),
      dueDay: z.string().min(1, t('operazioni:locazioni.schema.dueDayRequired')),
      rentAmount: z.string().min(1, t('operazioni:locazioni.schema.rentAmountRequired')),
      condoFee: z.string().optional(),
      depositAmount: z.string().optional(),
      adjustmentIndex: z.string().optional(),
      situation: z.enum(RentalContractSituation, {
        error: t('operazioni:locazioni.schema.situationRequired'),
      }),
      noticeDays: z.string().optional(),
      notes: z.string().optional(),
      stipulaDate: z.string().optional(),
      renewalDueDate: z.string().optional(),
    })
    .superRefine((values, ctx) => {
      const dueDay = Number(values.dueDay)

      if (values.rentAmount && !(Number(values.rentAmount) > 0)) {
        ctx.addIssue({
          code: 'custom',
          path: ['rentAmount'],
          message: t('operazioni:locazioni.schema.rentAmountInvalid'),
        })
      }

      if (values.tenantId && values.tenantId === values.ownerId) {
        ctx.addIssue({
          code: 'custom',
          path: ['tenantId'],
          message: t('operazioni:locazioni.schema.samePerson'),
        })
      }

      if (values.dueDay && (!Number.isInteger(dueDay) || dueDay < 1 || dueDay > 31)) {
        ctx.addIssue({
          code: 'custom',
          path: ['dueDay'],
          message: t('operazioni:locazioni.schema.dueDayInvalid'),
        })
      }

      if (values.noticeDays) {
        const noticeDays = Number(values.noticeDays)

        if (!Number.isInteger(noticeDays) || noticeDays < 0) {
          ctx.addIssue({
            code: 'custom',
            path: ['noticeDays'],
            message: t('operazioni:locazioni.schema.noticeDaysInvalid'),
          })
        }
      }

      if (values.endDate && values.startDate && values.endDate <= values.startDate) {
        ctx.addIssue({
          code: 'custom',
          path: ['endDate'],
          message: t('operazioni:locazioni.schema.endDateBeforeStart'),
        })
      }
    })
}

export type RentalContractFormValues = z.infer<ReturnType<typeof createRentalContractSchema>>
