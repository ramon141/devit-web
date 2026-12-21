import { useEffect, useRef, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { DEFAULT_COUNTRY } from '@/shared/constants/domain/cities'
import type { AxiosError } from 'axios'
import {
  getPropertyControllerCountQueryKey,
  getPropertyControllerFindByIdQueryKey,
  getPropertyControllerFindQueryKey,
  getPropertyPriceHistoryControllerFindQueryKey,
  getPropertyStatusHistoryControllerFindQueryKey,
  useAddressControllerCreate,
  useAddressControllerDeleteById,
  addressControllerUpdateById,
  propertyControllerCreate,
  propertyControllerUpdateById,
} from '@/api/generated/api'
import type { AddressPartialExcludingCreatedAtUpdatedAt, NewProperty, PropertyWithRelations } from '@/api/generated/models'
import { usePromisePopup } from '@/app/contexts/PromisePopupContext'
import { usePropertyDraft } from '@/pages/crm/Imoveis/contexts/PropertyDraftContext'
import { usePropertyFeatureControllerCreate } from '@/api/generated/api'
import type { PropertyFeatureCategory } from '@/api/generated/models'
import { getErrorMessageFromRequest, type ApiErrorResponse } from '@/shared/utils/errors/getErrorMessageFromRequest'
import { emptyStringsToNull } from '@/shared/utils/convert/emptyStringsToNull'
import { toNumberOrNull } from '@/shared/utils/convert/toNumberOrNull'
import { extractDuplicateInfo, type PropertyDuplicateInfo } from '@/pages/crm/Imoveis/types/duplicate'
import { uploadDraftFiles } from '@/pages/crm/Imoveis/utils/uploadDraftFiles'
import { createPropertySchema, type PropertyFormValues } from '@/pages/crm/Imoveis/schemas/propertySchema'
import { getAddressCityName } from '@/shared/constants/domain/cities'

const emptyValues: PropertyFormValues = {
  code: '',
  title: '',
  categoryId: '',
  ownerId: '',
  responsibleBrokerId: '',
  purpose: 'sale',
  status: 'available',
  featured: false,
  featuredOrder: '',
  publishedOnSite: false,
  useInChatbot: false,
  salePrice: undefined,
  rentPrice: undefined,
  condoFee: undefined,
  bedrooms: '',
  bathrooms: '',
  parkingSpots: '',
  areaSqm: '',
  description: '',
  internalDescription: '',
  instagramUrl: '',
  tiktokUrl: '',
  country: DEFAULT_COUNTRY,
  street: '',
  number: '',
  complement: '',
  neighborhoodId: '',
  city: '',
  cityId: '',
  region: '',
  postalCode: '',
}

type SaveRequest = { params: { allowDuplicateAddress: boolean } }

type UsePropertyFormProps = {
  property?: PropertyWithRelations | null
  initialCategoryId?: string
  onSaved: (id: string) => void
}

function propertyToFormValues(property: PropertyWithRelations): PropertyFormValues {
  return {
    code: property.code,
    title: property.title,
    categoryId: property.categoryId,
    ownerId: property.ownerId,
    responsibleBrokerId: property.responsibleBrokerId ?? '',
    purpose: property.purpose,
    status: property.status ?? 'available',
    featured: property.featured ?? false,
    featuredOrder: property.featuredOrder != null ? String(property.featuredOrder) : '',
    publishedOnSite: property.publishedOnSite ?? false,
    useInChatbot: property.useInChatbot ?? false,
    salePrice: property.salePrice != null ? String(property.salePrice) : undefined,
    rentPrice: property.rentPrice != null ? String(property.rentPrice) : undefined,
    condoFee: property.condoFee != null ? String(property.condoFee) : undefined,
    bedrooms: property.bedrooms != null ? String(property.bedrooms) : '',
    bathrooms: property.bathrooms != null ? String(property.bathrooms) : '',
    parkingSpots: property.parkingSpots != null ? String(property.parkingSpots) : '',
    areaSqm: property.areaSqm != null ? String(property.areaSqm) : '',
    description: property.description ?? '',
    internalDescription: property.internalDescription ?? '',
    instagramUrl: property.instagramUrl ?? '',
    tiktokUrl: property.tiktokUrl ?? '',
    country: property.address?.country ?? DEFAULT_COUNTRY,
    street: property.address?.street ?? '',
    number: property.address?.number ?? '',
    complement: property.address?.complement ?? '',
    neighborhoodId: property.address?.neighborhoodId ?? '',
    city: getAddressCityName(property.address),
    cityId: property.address?.cityId ?? '',
    region: property.address?.region ?? '',
    postalCode: property.address?.postalCode ?? '',
  }
}

export function usePropertyForm({ property, initialCategoryId, onSaved }: UsePropertyFormProps) {
  const { t } = useTranslation('imoveis')
  const queryClient = useQueryClient()
  const { promisePopup } = usePromisePopup()
  const { draft, resetDraft } = usePropertyDraft()
  const { mutateAsync: createFeature } = usePropertyFeatureControllerCreate()
  const { mutateAsync: createAddress } = useAddressControllerCreate()
  const { mutateAsync: deleteAddress } = useAddressControllerDeleteById()
  const [duplicateInfo, setDuplicateInfo] = useState<PropertyDuplicateInfo | null>(null)
  // Endereço repetido só avisa: depois da confirmação o mesmo envio vai com este parâmetro
  const { mutateAsync: updateAddress } = useMutation({
    mutationFn: ({ id, data, request }: { id: string; data: AddressPartialExcludingCreatedAtUpdatedAt; request: SaveRequest }) =>
      addressControllerUpdateById(id, data, request.params),
  })
  const { mutateAsync: createProperty, isPending: creating } = useMutation({
    mutationFn: ({ data, request }: { data: NewProperty; request: SaveRequest }) => propertyControllerCreate(data, request.params),
  })
  const { mutateAsync: updateProperty, isPending: updating } = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Parameters<typeof propertyControllerUpdateById>[1] }) =>
      propertyControllerUpdateById(id, data),
  })

  const form = useForm<PropertyFormValues>({
    resolver: zodResolver(createPropertySchema(t)),
    defaultValues: { ...emptyValues, categoryId: initialCategoryId ?? emptyValues.categoryId },
    mode: 'onChange',
    reValidateMode: 'onChange',
  })

  const loadedIdRef = useRef<string | undefined>(undefined)

  useEffect(() => {
    if (!property) return

    // Recarga do mesmo imóvel (ex.: depois de um erro ao salvar) mantém o que foi digitado
    const keepDirtyValues = loadedIdRef.current === property.id
    loadedIdRef.current = property.id
    form.reset(propertyToFormValues(property), { keepDirtyValues })
  }, [property, form])

  function invalidateList(savedId: string) {
    queryClient.invalidateQueries({ queryKey: getPropertyControllerFindByIdQueryKey(savedId) })
    queryClient.invalidateQueries({ queryKey: getPropertyControllerFindQueryKey() })
    queryClient.invalidateQueries({ queryKey: getPropertyControllerCountQueryKey() })
    // a aba Storico ficava com o cache antigo até recarregar a página
    // inteira depois de salvar um preço novo
    queryClient.invalidateQueries({ queryKey: getPropertyPriceHistoryControllerFindQueryKey() })
    queryClient.invalidateQueries({ queryKey: getPropertyStatusHistoryControllerFindQueryKey() })
  }

  async function saveProperty(values: PropertyFormValues, allowDuplicateAddress: boolean) {
    const request: SaveRequest = { params: { allowDuplicateAddress } }
    const cleaned = emptyStringsToNull(values)
    const addressData = {
      country: cleaned.country,
      street: cleaned.street,
      number: cleaned.number,
      complement: cleaned.complement,
      neighborhoodId: cleaned.neighborhoodId,
      cityId: cleaned.cityId,
      region: cleaned.region,
      postalCode: cleaned.postalCode,
    }

    const propertyData = {
      code: values.code,
      title: values.title,
      categoryId: values.categoryId,
      ownerId: values.ownerId,
      purpose: values.purpose,
      status: values.status,
      featured: values.featured,
      featuredOrder: toNumberOrNull(values.featuredOrder),
      publishedOnSite: values.publishedOnSite,
      useInChatbot: values.useInChatbot,
      salePrice: toNumberOrNull(values.salePrice),
      rentPrice: toNumberOrNull(values.rentPrice),
      condoFee: toNumberOrNull(values.condoFee),
      bedrooms: toNumberOrNull(values.bedrooms),
      bathrooms: toNumberOrNull(values.bathrooms),
      parkingSpots: toNumberOrNull(values.parkingSpots),
      areaSqm: toNumberOrNull(values.areaSqm),
      description: cleaned.description,
      internalDescription: cleaned.internalDescription,
      instagramUrl: values.instagramUrl?.trim() || null,
      tiktokUrl: values.tiktokUrl?.trim() || null,
    }

    if (property?.id) {
      await updateAddress({ id: property.addressId, data: addressData, request })
      await updateProperty({ id: property.id, data: propertyData })
      return { id: property.id, failed: [] }
    }

    const address = await createAddress({ data: addressData })
    const created = await createProperty({
      request,
      data: {
        ...propertyData,
        addressId: address.id ?? '',
        responsibleBrokerId: values.responsibleBrokerId || undefined,
        detail: draft.detail,
        additionalDetail: draft.additionalDetail,
        heatingDetail: draft.heatingDetail,
        commercialDetail: draft.commercialDetail,
        industrialDetail: draft.industrialDetail,
        landDetail: draft.landDetail,
        cadastralInfo: draft.cadastralInfo,
        locationDetail: draft.locationDetail,
        fees: draft.fees,
        rooms: draft.rooms,
        industrialAreas: draft.industrialAreas,
        owners: draft.owners,
      },
    }).catch(async (error: AxiosError<ApiErrorResponse>) => {
      // endereço criado para este imóvel não pode ficar solto quando o cadastro é bloqueado
      await deleteAddress({ id: address.id ?? '' }).catch(() => undefined)
      throw error
    })

    const createdId = created.id ?? ''

    // Características não entram no POST aninhado; vão logo depois, com o id em mãos
    await Promise.all(
      draft.features.map((feature) =>
        createFeature({
          data: {
            propertyId: createdId,
            category: feature.category as PropertyFeatureCategory,
            featureKey: feature.featureKey,
          },
        })
      )
    )

    const failed = await uploadDraftFiles(createdId, draft)

    resetDraft()
    return { id: createdId, failed }
  }

  function onSubmit(values: PropertyFormValues, allowDuplicateAddress = false) {
    promisePopup(saveProperty(values, allowDuplicateAddress), {
      pending: property ? t('toasts.saveProperty.pendingUpdate') : t('toasts.saveProperty.pendingCreate'),
      success: ({ id, failed }) => {
        invalidateList(id)
        onSaved(id)

        if (failed.length) return t('toasts.saveProperty.filesFailed', { files: failed.join(', ') })

        return property ? t('toasts.saveProperty.successUpdate') : t('toasts.saveProperty.successCreate')
      },
      error: (error: AxiosError<ApiErrorResponse>) => {
        const duplicate = extractDuplicateInfo(error)
        setDuplicateInfo(duplicate)

        // a janela de duplicidade já explica o motivo; texto vazio não abre o aviso do canto
        return duplicate ? '' : getErrorMessageFromRequest(error, t('toasts.saveProperty.error'))
      },
    })
  }

  return {
    form,
    isSubmitting: creating || updating,
    onSubmit: form.handleSubmit((values) => onSubmit(values)),
    confirmDuplicate: () => {
      setDuplicateInfo(null)
      void form.handleSubmit((values) => onSubmit(values, true))()
    },
    duplicateInfo,
    closeDuplicate: () => setDuplicateInfo(null),
  }
}
