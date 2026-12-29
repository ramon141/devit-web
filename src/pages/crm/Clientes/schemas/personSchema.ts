import dayjs from 'dayjs'
import { z } from 'zod'
import type { TFunction } from 'i18next'
import {
  NewPersonAcquisitionSource,
  NewPersonAgeRange,
  NewPersonPersonType,
  NewPersonRole,
} from '@/api/generated/models'
import { getPersonRoleColor } from '@/pages/crm/Clientes/schemas/personRoleColors'
import { PHONE_REGEX } from '@/shared/utils/text/phoneRegex'
import { withIcons } from '@/shared/utils/convert/optionDecorators'
import {
  ACQUISITION_SOURCE_ICONS,
  PERSON_TYPE_ICONS,
} from '@/shared/constants/ui/optionIcons'

export function getPersonRoleOptions(t: TFunction<'clientes'>) {
  const roles = [
    NewPersonRole.owner,
    NewPersonRole.tenant,
    NewPersonRole.buyer,
    NewPersonRole.guarantor,
    NewPersonRole.contact,
    'supplier',
  ]

  return roles.map((role) => ({
    value: role,
    label: t(`personRoleOptions.${role}`),
    dotClassName: getPersonRoleColor(role).dot,
  }))
}

export function getPersonAcquisitionSourceOptions(t: TFunction<'clientes'>) {
  return withIcons(
    Object.values(NewPersonAcquisitionSource)
      .filter((value): value is NonNullable<typeof value> => value !== null)
      .map((value) => ({ value, label: t(`personAcquisitionSourceOptions.${value}`) })),
    ACQUISITION_SOURCE_ICONS
  )
}

export function getPersonTypeOptions(t: TFunction<'clientes'>) {
  return withIcons(
    Object.values(NewPersonPersonType)
      .filter((value): value is NonNullable<typeof value> => value !== null)
      .map((value) => ({ value, label: t(`personTypeOptions.${value}`) })),
    PERSON_TYPE_ICONS
  )
}

export function getPersonAgeRangeOptions(t: TFunction<'clientes'>) {
  return Object.values(NewPersonAgeRange)
    .filter((value): value is NonNullable<typeof value> => value !== null)
    .map((value) => ({ value, label: t(`personAgeRangeOptions.${value}`) }))
}

// Endereço com ou sem protocolo (ex.: https://site.it, www.site.it, site.it/pagina)
const WEBSITE_REGEX = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(:\d+)?(\/\S*)?$/i

// Mesmo formato aceito pelo cadastro de imóveis e pela API
const POSTAL_CODE_REGEX = /^(\d{4,10})?$/

// Mesma faixa de datas plausíveis aceita pela API
const MIN_PLAUSIBLE_YEAR = 1900

const addressFields = [
  'street',
  'number',
  'complement',
  'neighborhoodId',
  'region',
  'postalCode',
  'country',
] as const

export function createPersonSchema(t: TFunction<'clientes'>) {
  return z
    .object({
      name: z.string().trim().min(2, t('personSchema.nameMin')),
      lastName: z.string().trim().max(150, t('personSchema.lastNameMax')).optional(),
      nickname: z.string().trim().max(150, t('personSchema.nicknameMax')).optional(),
      personType: z.enum(NewPersonPersonType, { error: t('personSchema.personTypeRequired') }),
      ageRange: z.enum(NewPersonAgeRange).optional().or(z.literal('')),
      role: z.enum(NewPersonRole, { error: t('personSchema.roleRequired') }),
      email: z.email(t('personSchema.emailInvalid')).optional().or(z.literal('')),
      phone: z.string().regex(PHONE_REGEX, t('personSchema.phoneInvalid')).optional().or(z.literal('')),
      secondaryPhone: z
        .string()
        .regex(PHONE_REGEX, t('personSchema.phoneInvalid'))
        .optional()
        .or(z.literal('')),
      tertiaryPhone: z
        .string()
        .regex(PHONE_REGEX, t('personSchema.phoneInvalid'))
        .optional()
        .or(z.literal('')),
      pec: z.email(t('personSchema.pecInvalid')).optional().or(z.literal('')),
      website: z
        .string()
        .trim()
        .max(255, t('personSchema.websiteMax'))
        .regex(WEBSITE_REGEX, t('personSchema.websiteInvalid'))
        .optional()
        .or(z.literal('')),
      profession: z.string().trim().max(150, t('personSchema.professionMax')).optional(),
      consentEmail: z.boolean(),
      consentWhatsapp: z.boolean(),
      acquisitionSource: z.enum(NewPersonAcquisitionSource).optional().or(z.literal('')),
      acquisitionSourceOther: z.string().trim().max(200).optional(),
      documentType: z.string().trim().optional(),
      documentNumber: z.string().trim().optional(),
      birthDate: z
        .string()
        .refine((value) => !value || !dayjs(value).isAfter(dayjs(), 'day'), t('personSchema.birthDateFuture'))
        .refine(
          (value) => !value || dayjs(value).year() >= MIN_PLAUSIBLE_YEAR,
          t('personSchema.birthDateImplausible', { year: MIN_PLAUSIBLE_YEAR })
        )
        .optional(),
      notes: z.string().optional(),
      active: z.boolean(),
      responsibleBrokerId: z.string().optional(),

      street: z.string().optional(),
      number: z.string().optional(),
      complement: z.string().optional(),
      neighborhoodId: z.string().optional(),
      city: z.string().trim().optional(),
      cityId: z.string().optional(),
      region: z.string().optional(),
      postalCode: z
        .string()
        .regex(POSTAL_CODE_REGEX, t('personSchema.postalCodeInvalid'))
        .optional(),
      country: z.string().optional(),
    })
    .superRefine((values, ctx) => {
      const hasOtherAddressData = addressFields.some((field) => values[field])

      if (hasOtherAddressData && !values.city) {
        ctx.addIssue({
          code: 'custom',
          path: ['city'],
          message: t('personSchema.cityRequired'),
        })
      }
    })
}

export type PersonFormValues = z.infer<ReturnType<typeof createPersonSchema>>
