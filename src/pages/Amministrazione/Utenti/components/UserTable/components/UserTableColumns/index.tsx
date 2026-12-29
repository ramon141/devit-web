import { StatusBadge } from '@/components/ui/display/status-badge'
import type { DataTableColumn } from '@/components/list/DataTable'
import type { UserExcludingPasswordHashWithRelations } from '@/api/generated/models'
import { getAccessLevelOptions } from '@/pages/Amministrazione/Utenti/schemas/userSchema'
import { getOptionLabel } from '@/shared/utils/convert/getOptionLabel'
import UserNameCell from '@/pages/Amministrazione/Utenti/components/UserNameCell'
import i18n from '@/i18n'
import UserTableActions from '@/pages/Amministrazione/Utenti/components/UserTable/components/UserTableColumns/components/UserTableActions'

type BuildUserTableColumnsProps = {
  onEdit: (user: UserExcludingPasswordHashWithRelations) => void
  onDelete: (user: UserExcludingPasswordHashWithRelations) => void
  avatarUrls: Map<string, string>
}

export function buildUserTableColumns({
  onEdit,
  onDelete,
  avatarUrls,
}: BuildUserTableColumnsProps): DataTableColumn<UserExcludingPasswordHashWithRelations>[] {
  const t = i18n.getFixedT(null, 'amministrazione')
  const accessLevelOptions = getAccessLevelOptions(t)

  return [
    {
      header: t('userTableColumns.name'),
      cell: (user) => (
        <UserNameCell user={user} avatarUrl={avatarUrls.get(user.avatarId ?? '')} />
      ),
    },
    { header: t('userTableColumns.email'), cell: (user) => user.email, mobileFullWidth: true },
    {
      header: t('userTableColumns.level'),
      cell: (user) => (
        <StatusBadge value={user.accessLevel}>
          {getOptionLabel(accessLevelOptions, user.accessLevel)}
        </StatusBadge>
      ),
    },
    {
      header: t('userTableColumns.status'),
      cell: (user) => (
        <StatusBadge value={user.active ? 'active' : 'inactive'}>
          {user.active ? t('userTableColumns.active') : t('userTableColumns.inactive')}
        </StatusBadge>
      ),
    },
    {
      header: t('userTableColumns.actions'),
      headerClassName: 'w-24 text-right',
      cellClassName: 'text-right',
      isActions: true,
      cell: (user) => <UserTableActions user={user} onEdit={onEdit} onDelete={onDelete} />,
    },
  ]
}
