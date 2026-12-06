import type { TFunction } from 'i18next'
import type { SelectFieldOption } from '@/components/fields/SelectField'

// Opções de ordenação por data de cadastro / última alteração
export function getRecordOrderOptions(t: TFunction<'common'>): SelectFieldOption[] {
  return [
    { value: 'createdAt_desc', label: t('recordOrderBy.createdAtDesc') },
    { value: 'createdAt_asc', label: t('recordOrderBy.createdAtAsc') },
    { value: 'updatedAt_desc', label: t('recordOrderBy.updatedAtDesc') },
    { value: 'updatedAt_asc', label: t('recordOrderBy.updatedAtAsc') },
  ]
}
