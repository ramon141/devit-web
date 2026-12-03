import { formatPhone, normalizePhone } from '@/shared/utils/format/formatPhone'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import type { AxiosError } from 'axios'
import {
  getPersonControllerFindQueryKey,
  getPersonControllerFindByIdQueryKey,
  getPersonControllerCountQueryKey,
  useAddressControllerCreate,
  useAddressControllerDeleteById,
  useAddressControllerUpdateById,
  usePersonControllerCreate,
  usePersonControllerUpdateById,
} from '@/api/generated/api'
import type { Person, PersonWithRelations } from '@/api/generated/models'
import { usePromisePopup } from '@/app/contexts/PromisePopupContext'
import { getErrorMessageFromRequest, type ApiErrorResponse } from '@/shared/utils/errors/getErrorMessageFromRequest'
import { emptyStringsToNull } from '@/shared/utils/convert/emptyStringsToNull'
import { toISODateOrNull } from '@/shared/utils/convert/toISODateOrNull'
import { createPersonSchema, type PersonFormValues } from '@/pages/crm/Clientes/schemas/personSchema'

export const emptyPersonValues: PersonFormValues = {
  name: '',
  role: 'contact',
  email: '',
  phone: '',
  secondaryPhone: '',
  acquisitionSource: '',
  acquisitionSourceOther: '',
  documentType: '',
  documentNumber: '',
  birthDate: '',
  notes: '',
  active: true,
  responsibleBrokerId: '',
  country: '',
  street: '',
  number: '',
  complement: '',
  neighborhoodId: '',
  city: '',
  region: '',
  postalCode: '',
}

type UsePersonFormProps = {
  person?: PersonWithRelations | null
  onSaved: () => void
  onCreated?: (created: Person) => void
}

export function personToFormValues(person: PersonWithRelations): PersonFormValues {
  return {
    name: person.name,
    role: person.role,
    email: person.email ?? '',
    phone: formatPhone(person.phone ?? ''),
    secondaryPhone: formatPhone(person.secondaryPhone ?? ''),
    acquisitionSource: person.acquisitionSource ?? '',
    acquisitionSourceOther: person.acquisitionSourceOther ?? '',
    documentType: person.documentType ?? '',
    documentNumber: person.documentNumber ?? '',
    // a API devolve ISO completo; <input type="date"> exige "YYYY-MM-DD"
    birthDate: person.birthDate?.slice(0, 10) ?? '',
    notes: person.notes ?? '',
    active: person.active ?? true,
    responsibleBrokerId: person.responsibleBrokerId ?? '',
    country: person.address?.country ?? '',
    street: person.address?.street ?? '',
    number: person.address?.number ?? '',
    complement: person.address?.complement ?? '',
    neighborhoodId: person.address?.neighborhoodId ?? '',
    city: person.address?.city ?? '',
    region: person.address?.region ?? '',
    postalCode: person.address?.postalCode ?? '',
  }
}

function hasAddressData(values: PersonFormValues) {
  return Boolean(
    values.country ||
      values.street ||
      values.number ||
      values.complement ||
      values.neighborhoodId ||
      values.city ||
      values.region ||
      values.postalCode
  )
}

export function usePersonForm({ person, onSaved, onCreated }: UsePersonFormProps) {
  const { t } = useTranslation('clientes')
  const queryClient = useQueryClient()
  const { promisePopup } = usePromisePopup()
  const { mutateAsync: createAddress } = useAddressControllerCreate()
  const { mutateAsync: updateAddress } = useAddressControllerUpdateById()
  const { mutateAsync: deleteAddress } = useAddressControllerDeleteById()
  const { mutateAsync: create, isPending: creating } = usePersonControllerCreate()
  const { mutateAsync: update, isPending: updating } = usePersonControllerUpdateById()

  // usar a prop `values` do RHF em vez de reset() manual num
  // useEffect. O reset manual sem `keepFieldsRef` perde o registro dos
  // campos sob React.StrictMode (duplo efeito em dev), e o usuário digita
  // em campos que já foram desregistrados — o submit então lê valores
  // vazios mesmo com o DOM mostrando o texto digitado. A prop `values`
  // é o mecanismo nativo do RHF para formulário alimentado por dado
  // assíncrono e lida com isso corretamente (reset só quando o conteúdo
  // muda de fato, via comparação profunda).
  const form = useForm<PersonFormValues>({
    resolver: zodResolver(createPersonSchema(t)),
    defaultValues: emptyPersonValues,
    values: person ? personToFormValues(person) : emptyPersonValues,
  })

  function invalidateList() {
    queryClient.invalidateQueries({ queryKey: getPersonControllerFindQueryKey() })
    queryClient.invalidateQueries({ queryKey: getPersonControllerCountQueryKey() })

    if (person?.id) {
      queryClient.invalidateQueries({ queryKey: getPersonControllerFindByIdQueryKey(person.id) })
    }
  }

  async function resolveAddressId(values: PersonFormValues) {
    if (!hasAddressData(values)) {
      return person?.addressId ?? undefined
    }

    const addressData = {
      country: values.country || undefined,
      street: values.street || undefined,
      number: values.number || undefined,
      complement: values.complement || undefined,
      neighborhoodId: values.neighborhoodId || undefined,
      city: values.city as string,
      region: values.region || undefined,
      postalCode: values.postalCode || undefined,
    }

    if (person?.addressId) {
      await updateAddress({ id: person.addressId, data: addressData })
      return person.addressId
    }

    const address = await createAddress({ data: addressData })
    return address.id
  }

  async function savePerson(values: PersonFormValues) {
    const addressId = await resolveAddressId(values)
    const createdNewAddress = !!addressId && addressId !== person?.addressId
    const data = emptyStringsToNull({
      name: values.name,
      role: values.role,
      email: values.email,
      phone: normalizePhone(values.phone ?? ''),
      secondaryPhone: normalizePhone(values.secondaryPhone ?? ''),
      documentType: values.documentType,
      documentNumber: values.documentNumber,
      notes: values.notes,
      active: values.active,
      addressId,
    })

    const payload = {
      ...data,
      acquisitionSource: values.acquisitionSource || null,
      acquisitionSourceOther:
        values.acquisitionSource === 'other' ? values.acquisitionSourceOther?.trim() || null : null,
      // a API espera date-time ISO completo para birthDate; o
      // <input type="date"> só devolve "YYYY-MM-DD" e era enviado cru, o
      // que a API rejeitava com 422 (formato inválido)
      birthDate: toISODateOrNull(values.birthDate),
      responsibleBrokerId: values.responsibleBrokerId || null,
    }

    try {
      if (person?.id) return await update({ id: person.id, data: payload })

      const created = await create({ data: payload })
      onCreated?.(created)

      return created
    } catch (error) {
      // endereço recém-criado ficava órfão quando a criação da pessoa
      // falhava depois (ex: documento duplicado) — compensa desfazendo o endereço
      if (createdNewAddress && addressId) {
        await deleteAddress({ id: addressId }).catch(() => undefined)
      }

      throw error
    }
  }

  function onSubmit(values: PersonFormValues) {
    promisePopup(savePerson(values), {
      pending: person ? t('usePersonForm.pendingUpdate') : t('usePersonForm.pendingCreate'),
      success: () => {
        invalidateList()
        onSaved()
        return person
          ? t('usePersonForm.successUpdate')
          : t('usePersonForm.successCreate')
      },
      error: (error: AxiosError<ApiErrorResponse>) =>
        getErrorMessageFromRequest(error, t('usePersonForm.error')),
    })
  }

  return {
    form,
    isSubmitting: creating || updating,
    onSubmit: form.handleSubmit(onSubmit),
  }
}
