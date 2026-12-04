import { useEffect, useMemo, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useQueryClient } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import {
  getUserControllerCountQueryKey,
  getUserControllerFindByIdQueryKey,
  getUserControllerFindQueryKey,
  useAttachmentControllerFindById,
  useUserControllerCreate,
  useUserControllerUpdateById,
} from '@/api/generated/api'
import type { UserExcludingPasswordHashWithRelations } from '@/api/generated/models'
import { usePromisePopup } from '@/app/contexts/PromisePopupContext'
import { useAttachmentUpload } from '@/shared/hooks/ui/useAttachmentUpload'
import { getErrorMessageFromRequest, type ApiErrorResponse } from '@/shared/utils/errors/getErrorMessageFromRequest'
import { emptyStringsToNull } from '@/shared/utils/convert/emptyStringsToNull'
import { createUserSchema, type UserFormValues } from '@/pages/Amministrazione/Utenti/schemas/userSchema'

const emptyValues: UserFormValues = {
  fullName: '',
  email: '',
  accessLevel: 'broker',
  calendarColor: '',
  active: true,
  password: '',
}

type UseUserFormProps = {
  open?: boolean
  user?: UserExcludingPasswordHashWithRelations | null
  onSaved: () => void
}

// A API devolve o código genérico de duplicidade quando o e-mail já existe
const DUPLICATE_ERROR_CODE = 'error_message_duplicate'

export function useUserForm({ open, user, onSaved }: UseUserFormProps) {
  const { t } = useTranslation('amministrazione')
  const queryClient = useQueryClient()
  const { promisePopup } = usePromisePopup()
  const { mutateAsync: create, isPending: creating } = useUserControllerCreate()
  const { mutateAsync: update, isPending: updating } = useUserControllerUpdateById()
  const { uploadFile } = useAttachmentUpload()
  const [avatarFiles, setAvatarFiles] = useState<File[]>([])
  const { data: avatar } = useAttachmentControllerFindById(user?.avatarId ?? '', undefined, {
    query: { enabled: !!user?.avatarId },
  })

  const userSchema = useMemo(() => createUserSchema(t, !user), [t, user])

  const form = useForm<UserFormValues>({
    resolver: zodResolver(userSchema),
    defaultValues: emptyValues,
  })

  // Ao abrir o modal ou trocar o usuário, o formulário e o avatar voltam ao estado inicial
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset de formulário externo (react-hook-form) junto com o estado local
    setAvatarFiles([])
    form.reset(
      user
        ? {
            fullName: user.fullName,
            email: user.email,
            accessLevel: user.accessLevel,
            calendarColor: user.calendarColor ?? '',
            active: user.active ?? true,
            password: '',
          }
        : emptyValues,
      { keepFieldsRef: true },
    )
  }, [user, form, open])

  function invalidateList() {
    queryClient.invalidateQueries({ queryKey: getUserControllerFindQueryKey() })
    queryClient.invalidateQueries({ queryKey: getUserControllerCountQueryKey() })

    if (user?.id) {
      queryClient.invalidateQueries({ queryKey: getUserControllerFindByIdQueryKey(user.id) })
    }
  }

  async function saveUser(values: UserFormValues) {
    const { password, ...rest } = emptyStringsToNull(values)
    const avatarId = avatarFiles[0] ? (await uploadFile(avatarFiles[0], 'avatars')).id : undefined

    if (user?.id) {
      return update({
        id: user.id,
        data: { ...rest, ...(password && { password }), ...(avatarId && { avatarId }) },
      })
    }

    return create({ data: { ...rest, password: password ?? '', ...(avatarId && { avatarId }) } })
  }

  function onSubmit(values: UserFormValues) {
    promisePopup(saveUser(values), {
      pending: user ? t('userForm.pendingUpdate') : t('userForm.pendingCreate'),
      success: () => {
        invalidateList()
        onSaved()
        return user ? t('userForm.successUpdate') : t('userForm.successCreate')
      },
      error: (error: AxiosError<ApiErrorResponse>) =>
        error.response?.data?.error?.code === DUPLICATE_ERROR_CODE
          ? t('userForm.duplicateEmail')
          : getErrorMessageFromRequest(error, t('userForm.error')),
    })
  }

  return {
    form,
    avatarFiles,
    setAvatarFiles,
    avatarUrl: avatar?.url ?? undefined,
    isSubmitting: creating || updating,
    isEditing: !!user,
    onSubmit: form.handleSubmit(onSubmit),
  }
}
