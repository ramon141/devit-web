import { useTranslation } from 'react-i18next'
import { useQueryClient } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import {
  getUserControllerCountQueryKey,
  getUserControllerFindQueryKey,
  useUserControllerUpdateById,
} from '@/api/generated/api'
import { usePromisePopup } from '@/app/contexts/PromisePopupContext'
import {
  getErrorMessageFromRequest,
  type ApiErrorResponse,
} from '@/shared/utils/errors/getErrorMessageFromRequest'

export function useToggleUserActive() {
  const { t } = useTranslation('amministrazione')
  const queryClient = useQueryClient()
  const { promisePopup } = usePromisePopup()
  const { mutateAsync: update, isPending } = useUserControllerUpdateById()

  function handleToggle(id: string, active: boolean) {
    const key = active ? 'activate' : 'deactivate'

    promisePopup(update({ id, data: { active } }), {
      pending: t(`userStatus.${key}.pending`),
      success: () => {
        queryClient.invalidateQueries({ queryKey: getUserControllerFindQueryKey() })
        queryClient.invalidateQueries({ queryKey: getUserControllerCountQueryKey() })

        return t(`userStatus.${key}.success`)
      },
      error: (error: AxiosError<ApiErrorResponse>) =>
        getErrorMessageFromRequest(error, t('userStatus.error')),
    })
  }

  return { handleToggle, isPending }
}
