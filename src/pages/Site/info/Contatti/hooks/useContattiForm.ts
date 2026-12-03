import { useMemo, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import type { AxiosError } from 'axios'
import { usePublicLeadControllerCreate } from '@/api/generated/api'
import { usePromisePopup } from '@/app/contexts/PromisePopupContext'
import {
  getErrorMessageFromRequest,
  type ApiErrorResponse,
} from '@/shared/utils/errors/getErrorMessageFromRequest'
import {
  createContattiSchema,
  type ContattiFormValues,
} from '@/pages/Site/info/Contatti/schemas/contattiSchema'

const emptyValues: ContattiFormValues = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  acceptPrivacy: false,
}

export function useContattiForm() {
  const { t } = useTranslation('site')
  const { promisePopup } = usePromisePopup()
  const { mutateAsync, isPending } = usePublicLeadControllerCreate()
  // Key do <form noValidate>: forçar remontagem no sucesso, pois o reset do RHF não
  // limpa visualmente os inputs (ref interna do Field do base-ui prevalece)
  const [formKey, setFormKey] = useState(0)
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null)

  const contattiSchema = useMemo(() => createContattiSchema(t), [t])

  const form = useForm<ContattiFormValues>({
    resolver: zodResolver(contattiSchema),
    defaultValues: emptyValues,
  })

  function onSubmit(values: ContattiFormValues) {
    const promise = mutateAsync({
      data: {
        turnstileToken,
        requestType: 'contact',
        name: values.name,
        email: values.email,
        phone: values.phone,
        subject: values.subject,
        message: values.message,
      },
    })

    promisePopup(promise, {
      pending: t('contatti.toastPending'),
      success: () => {
        form.reset(emptyValues)
        setFormKey((key) => key + 1)
        return t('contatti.toastSuccess')
      },
      error: (error: AxiosError<ApiErrorResponse>) =>
        getErrorMessageFromRequest(error, t('contatti.toastError')),
    })
  }

  return {
    form,
    formKey,
    setTurnstileToken,
    isSubmitting: isPending,
    onSubmit: form.handleSubmit(onSubmit),
  }
}
