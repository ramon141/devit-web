import dayjs from 'dayjs'
import { z } from 'zod'
import type { TFunction } from 'i18next'
import { LeadPurpose, LeadRequestType, LeadSource, LeadStatus } from '@/api/generated/models'
import { PHONE_REGEX } from '@/shared/utils/text/phoneRegex'
import { withIcons } from '@/shared/utils/convert/optionDecorators'
import {
  LEAD_SOURCE_ICONS,
  PURPOSE_ICONS,
  REQUEST_TYPE_ICONS,
} from '@/shared/constants/ui/optionIcons'

export function getLeadStatusOptions(t: TFunction<'clientes'>) {
  return [
    { value: LeadStatus.new, label: t('leadStatusOptions.new'), dotClassName: leadStatusColors.new.dot },
    { value: LeadStatus.contacted, label: t('leadStatusOptions.contacted'), dotClassName: leadStatusColors.contacted.dot },
    { value: LeadStatus.negotiating, label: t('leadStatusOptions.negotiating'), dotClassName: leadStatusColors.negotiating.dot },
    { value: LeadStatus.converted, label: t('leadStatusOptions.converted'), dotClassName: leadStatusColors.converted.dot },
    { value: LeadStatus.lost, label: t('leadStatusOptions.lost'), dotClassName: leadStatusColors.lost.dot },
  ]
}

type LeadStatusColor = {
  dot: string
  border: string
}

// classes completas para o Tailwind detectar
export const leadStatusColors: Record<NonNullable<LeadStatus>, LeadStatusColor> = {
  new: { dot: 'bg-sky-500', border: 'border-l-sky-500' },
  contacted: { dot: 'bg-amber-500', border: 'border-l-amber-500' },
  negotiating: { dot: 'bg-violet-500', border: 'border-l-violet-500' },
  converted: { dot: 'bg-emerald-500', border: 'border-l-emerald-500' },
  lost: { dot: 'bg-red-500', border: 'border-l-red-500' },
}

export function getLeadSourceOptions(t: TFunction<'clientes'>) {
  return withIcons(
    [
      { value: LeadSource.portal, label: t('leadSourceOptions.portal') },
      { value: LeadSource.site, label: t('leadSourceOptions.site') },
      { value: LeadSource.phone, label: t('leadSourceOptions.phone') },
      { value: LeadSource.referral, label: t('leadSourceOptions.referral') },
      { value: LeadSource.social_media, label: t('leadSourceOptions.socialMedia') },
      { value: LeadSource.walk_in, label: t('leadSourceOptions.walkIn') },
      { value: LeadSource.whatsapp_chatbot, label: t('leadSourceOptions.whatsappChatbot') },
      { value: LeadSource.showcase, label: t('leadSourceOptions.showcase') },
      { value: LeadSource.internet, label: t('leadSourceOptions.internet') },
      { value: LeadSource.other, label: t('leadSourceOptions.other') },
    ],
    LEAD_SOURCE_ICONS
  )
}

export function getLeadRequestTypeOptions(t: TFunction<'clientes'>) {
  return withIcons(
    [
      { value: LeadRequestType.search, label: t('leadRequestTypeOptions.search') },
      { value: LeadRequestType.valuation, label: t('leadRequestTypeOptions.valuation') },
      { value: LeadRequestType.contact, label: t('leadRequestTypeOptions.contact') },
    ],
    REQUEST_TYPE_ICONS
  )
}

export function getLeadPurposeOptions(t: TFunction<'clientes'>) {
  return withIcons(
    [
      { value: LeadPurpose.rent, label: t('leadPurposeOptions.rent') },
      { value: LeadPurpose.sale, label: t('leadPurposeOptions.sale') },
      { value: LeadPurpose.rent_or_sale, label: t('leadPurposeOptions.rentOrSale') },
    ],
    PURPOSE_ICONS
  )
}

const MIN_MAX_PAIRS = [
  ['minBudget', 'maxBudget'],
  ['minAreaSqm', 'maxAreaSqm'],
  ['minRooms', 'maxRooms'],
  ['minBedrooms', 'maxBedrooms'],
  ['minBathrooms', 'maxBathrooms'],
  ['minFloor', 'maxFloor'],
] as const

// andar pode ser negativo (interrato/seminterrato)
const SIGNED_KEYS: ReadonlyArray<string> = ['minFloor', 'maxFloor']

// contagens e andar são números inteiros na API
const INTEGER_KEYS: ReadonlyArray<string> = [
  'minRooms',
  'maxRooms',
  'minBedrooms',
  'maxBedrooms',
  'minBathrooms',
  'maxBathrooms',
  'minFloor',
  'maxFloor',
]

function createLeadObject(t: TFunction<'clientes'>) {
  return z.object({
    name: z.string().trim().min(2, t('leadSchema.nameMin')),
    phone: z.string().regex(PHONE_REGEX, t('leadSchema.phoneInvalid')).optional().or(z.literal('')),
    email: z.email(t('leadSchema.emailInvalid')).optional().or(z.literal('')),
    firstContactAt: z
      .string()
      .refine(
        (value) => !value || !dayjs(value).isAfter(dayjs(), 'day'),
        t('leadSchema.firstContactFuture'),
      )
      .optional(),
    status: z.enum(LeadStatus, { error: t('leadSchema.statusRequired') }),
    source: z.enum(LeadSource).optional(),
    requestType: z.enum(LeadRequestType).optional(),
    maxBudget: z.string().optional(),
    subject: z.string().optional(),
    lossReason: z.string().optional(),
    notes: z.string().optional(),
    assignedToId: z.string().optional(),
    purpose: z.enum(LeadPurpose).optional(),
    categoryId: z.string().optional(),
    expiresAt: z.string().optional(),
    minBudget: z.string().optional(),
    minAreaSqm: z.string().optional(),
    maxAreaSqm: z.string().optional(),
    minRooms: z.string().optional(),
    maxRooms: z.string().optional(),
    minBedrooms: z.string().optional(),
    maxBedrooms: z.string().optional(),
    minBathrooms: z.string().optional(),
    maxBathrooms: z.string().optional(),
    minFloor: z.string().optional(),
    maxFloor: z.string().optional(),
    wantsElevator: z.boolean(),
    wantsParking: z.boolean(),
    wantsTerrace: z.boolean(),
    wantsBalcony: z.boolean(),
    wantsGarden: z.boolean(),
    wantsCondominium: z.boolean(),
    wantsLowFloor: z.boolean(),
    wantsMidFloor: z.boolean(),
    wantsHighFloor: z.boolean(),
    wantsTopFloor: z.boolean(),
    wantsBarrierFree: z.boolean(),
    neighborhoodIds: z.array(z.string()),
    cityIds: z.array(z.string()),
  })
}

type LeadObjectValues = z.infer<ReturnType<typeof createLeadObject>>

function refineLeadRanges(
  values: LeadObjectValues,
  ctx: z.RefinementCtx,
  t: TFunction<'clientes'>,
) {
  for (const [minKey, maxKey] of MIN_MAX_PAIRS) {
    const min = values[minKey]
    const max = values[maxKey]

    for (const key of [minKey, maxKey]) {
      const value = values[key]
      if (!value) continue

      if (!SIGNED_KEYS.includes(key) && Number(value) < 0) {
        ctx.addIssue({ code: 'custom', path: [key], message: t('leadSchema.negativeValue') })
      }

      if (INTEGER_KEYS.includes(key) && !Number.isInteger(Number(value))) {
        ctx.addIssue({ code: 'custom', path: [key], message: t('leadSchema.integerValue') })
      }
    }

    if (!min || !max) continue
    if (Number(min) > Number(max)) {
      ctx.addIssue({
        code: 'custom',
        path: [maxKey],
        message: t('leadSchema.minGreaterThanMax'),
      })
    }
  }
}

export function createLeadSchema(t: TFunction<'clientes'>) {
  return createLeadObject(t).superRefine((values, ctx) => refineLeadRanges(values, ctx, t))
}

export type LeadFormValues = z.infer<ReturnType<typeof createLeadSchema>>
