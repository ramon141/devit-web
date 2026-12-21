import { formatPhone } from '@/shared/utils/format/formatPhone'
import { zodResolver } from '@hookform/resolvers/zod'
import dayjs from 'dayjs'
import { useForm } from 'react-hook-form'
import { useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import type { AxiosError } from 'axios'
import {
  getPersonControllerFindQueryKey,
  getPersonControllerFindByIdQueryKey,
  getPersonControllerCountQueryKey,
} from '@/api/generated/api'
import type { Person, PersonWithRelations } from '@/api/generated/models'
import { usePromisePopup } from '@/app/contexts/PromisePopupContext'
import { getErrorMessageFromRequest, type ApiErrorResponse } from '@/shared/utils/errors/getErrorMessageFromRequest'
import {
  usePersonConsents,
  defaultPersonConsents,
  type PersonConsents,
} from '@/pages/crm/Clientes/hooks/usePersonConsents'
import { usePersonSave } from '@/pages/crm/Clientes/hooks/usePersonSave'
import { createPersonSchema, type PersonFormValues } from '@/pages/crm/Clientes/schemas/personSchema'
import { getAddressCityName } from '@/shared/constants/domain/cities'

export const emptyPersonValues: PersonFormValues = {
  name: '',
  lastName: '',
  nickname: '',
  personType: 'individual',
  ageRange: '',
  role: 'contact',
  email: '',
  pec: '',
  phone: '',
  secondaryPhone: '',
  tertiaryPhone: '',
  website: '',
  profession: '',
  ...defaultPersonConsents,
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
  cityId: '',
  region: '',
  postalCode: '',
}

type UsePersonFormProps = {
  person?: PersonWithRelations | null
  onSaved: () => void
  onCreated?: (created: Person) => void
  // função pré-selecionada ao criar uma pessoa nova (ex.: proprietário)
  defaultRole?: PersonFormValues['role']
}

export function personToFormValues(
  person: PersonWithRelations,
  consents: PersonConsents = defaultPersonConsents
): PersonFormValues {
  return {
    ...consents,
    name: person.name,
    lastName: person.lastName ?? '',
    nickname: person.nickname ?? '',
    personType: person.personType ?? 'individual',
    ageRange: person.ageRange ?? '',
    profession: person.profession ?? '',
    pec: person.pec ?? '',
    website: person.website ?? '',
    role: person.role,
    email: person.email ?? '',
    phone: formatPhone(person.phone ?? ''),
    secondaryPhone: formatPhone(person.secondaryPhone ?? ''),
    tertiaryPhone: formatPhone(person.tertiaryPhone ?? ''),
    acquisitionSource: person.acquisitionSource ?? '',
    acquisitionSourceOther: person.acquisitionSourceOther ?? '',
    documentType: person.documentType ?? '',
    documentNumber: person.documentNumber ?? '',
    // a API devolve ISO completo; <input type="date"> exige "YYYY-MM-DD"
    birthDate: person.birthDate ? dayjs(person.birthDate).format('YYYY-MM-DD') : '',
    notes: person.notes ?? '',
    active: person.active ?? true,
    responsibleBrokerId: person.responsibleBrokerId ?? '',
    country: person.address?.country ?? '',
    street: person.address?.street ?? '',
    number: person.address?.number ?? '',
    complement: person.address?.complement ?? '',
    neighborhoodId: person.address?.neighborhoodId ?? '',
    city: getAddressCityName(person.address),
    cityId: person.address?.cityId ?? '',
    region: person.address?.region ?? '',
    postalCode: person.address?.postalCode ?? '',
  }
}

export function usePersonForm({ person, onSaved, onCreated, defaultRole }: UsePersonFormProps) {
  const newPersonValues: PersonFormValues = {
    ...emptyPersonValues,
    role: defaultRole ?? emptyPersonValues.role,
  }
  const { t } = useTranslation('clientes')
  const queryClient = useQueryClient()
  const { promisePopup } = usePromisePopup()
  const { consents, consentsReady, syncConsents } = usePersonConsents(person?.id)
  const { savePerson, isSaving } = usePersonSave({ person, onCreated, syncConsents })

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
    defaultValues: newPersonValues,
    // só aplica quando os consentimentos carregaram, para o form não resetar e perder edições
    values: !consentsReady
      ? undefined
      : person
        ? personToFormValues(person, consents)
        : newPersonValues,
  })

  function invalidateList() {
    queryClient.invalidateQueries({ queryKey: getPersonControllerFindQueryKey() })
    queryClient.invalidateQueries({ queryKey: getPersonControllerCountQueryKey() })

    if (person?.id) {
      queryClient.invalidateQueries({ queryKey: getPersonControllerFindByIdQueryKey(person.id) })
    }
  }

  function onSubmit(values: PersonFormValues) {
    if (!consentsReady) return

    promisePopup(savePerson(values), {
      pending: person ? t('usePersonForm.pendingUpdate') : t('usePersonForm.pendingCreate'),
      success: (result) => {
        invalidateList()
        onSaved()

        if (result.consentsFailed) return t('usePersonForm.successConsentsFailed')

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
    isSubmitting: isSaving || !consentsReady,
    onSubmit: form.handleSubmit(onSubmit),
  }
}
