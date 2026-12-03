import { useEffect, useMemo } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useQueryClient } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import {
  getPropertyCategoryControllerCountQueryKey,
  getPropertyCategoryControllerFindQueryKey,
  usePropertyCategoryControllerCreate,
  usePropertyCategoryControllerUpdateById,
} from '@/api/generated/api'
import type { PropertyCategory } from '@/api/generated/models'
import { usePromisePopup } from '@/app/contexts/PromisePopupContext'
import { getErrorMessageFromRequest, type ApiErrorResponse } from '@/shared/utils/errors/getErrorMessageFromRequest'
import { emptyStringsToNull } from '@/shared/utils/convert/emptyStringsToNull'
import { toNumberOrNull } from '@/shared/utils/convert/toNumberOrNull'
import { createCategorySchema, type CategoryFormValues } from '@/pages/Amministrazione/Categorie/schemas/categorySchema'

const emptyValues: CategoryFormValues = {
  name: '',
  slug: '',
  kind: '',
  icon: '',
  displayOrder: '',
  active: true,
}

type UseCategoryFormProps = {
  open?: boolean
  category?: PropertyCategory | null
  onSaved: () => void
}

export function useCategoryForm({ open, category, onSaved }: UseCategoryFormProps) {
  const { t } = useTranslation('amministrazione')
  const queryClient = useQueryClient()
  const { promisePopup } = usePromisePopup()
  const { mutateAsync: create, isPending: creating } = usePropertyCategoryControllerCreate()
  const { mutateAsync: update, isPending: updating } = usePropertyCategoryControllerUpdateById()
  const categorySchema = useMemo(() => createCategorySchema(t), [t])

  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: emptyValues,
  })

  useEffect(() => {
    form.reset(
      category
        ? {
            name: category.name,
            slug: category.slug,
            kind: category.kind ?? '',
            icon: category.icon ?? '',
            displayOrder: category.displayOrder != null ? String(category.displayOrder) : '',
            active: category.active ?? true,
          }
        : emptyValues
    )
  }, [category, form, open])

  function invalidateList() {
    queryClient.invalidateQueries({ queryKey: getPropertyCategoryControllerFindQueryKey() })
    queryClient.invalidateQueries({ queryKey: getPropertyCategoryControllerCountQueryKey() })
  }

  function onSubmit(values: CategoryFormValues) {
    const cleaned = emptyStringsToNull(values)
    const data = {
      ...cleaned,
      kind: values.kind ? values.kind : null,
      displayOrder: toNumberOrNull(values.displayOrder),
    }

    const promise = category?.id ? update({ id: category.id, data }) : create({ data })

    promisePopup(promise, {
      pending: category ? t('categoryForm.pendingUpdate') : t('categoryForm.pendingCreate'),
      success: () => {
        invalidateList()
        onSaved()
        return category ? t('categoryForm.successUpdate') : t('categoryForm.successCreate')
      },
      error: (error: AxiosError<ApiErrorResponse>) =>
        getErrorMessageFromRequest(error, t('categoryForm.error')),
    })
  }

  return {
    form,
    isSubmitting: creating || updating,
    onSubmit: form.handleSubmit(onSubmit),
  }
}
