import { useTranslation } from 'react-i18next'
import SelectField from '@/components/fields/SelectField'
import FormFieldWrapper from '@/components/form/FormFieldWrapper'
import type { UserFiltersValues } from '@/pages/Amministrazione/Utenti/hooks/useUserList'
import { getAccessLevelOptions } from '@/pages/Amministrazione/Utenti/schemas/userSchema'

type UserFiltersProps = {
  filters: UserFiltersValues
  onChange: (filters: UserFiltersValues) => void
}

// Filtros de status e nível da lista de usuários
function UserFilters({ filters, onChange }: UserFiltersProps) {
  const { t } = useTranslation('amministrazione')
  const statusOptions = [
    { value: 'active', label: t('userTableColumns.active') },
    { value: 'inactive', label: t('userTableColumns.inactive') },
  ]

  return (
    <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
      <FormFieldWrapper id="utenti-status-filter" label={t('userTableColumns.status')}>
        <SelectField
          value={filters.status}
          onValueChange={(value) => onChange({ ...filters, status: value as UserFiltersValues['status'] })}
          options={statusOptions}
          placeholder={t('listFilters.all')}
        />
      </FormFieldWrapper>

      <FormFieldWrapper id="utenti-level-filter" label={t('userTableColumns.level')}>
        <SelectField
          value={filters.accessLevel}
          onValueChange={(value) =>
            onChange({ ...filters, accessLevel: value as UserFiltersValues['accessLevel'] })
          }
          options={getAccessLevelOptions(t)}
          placeholder={t('listFilters.all')}
        />
      </FormFieldWrapper>
    </div>
  )
}

export default UserFilters
