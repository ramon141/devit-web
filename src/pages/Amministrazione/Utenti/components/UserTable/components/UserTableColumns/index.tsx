import { StatusBadge } from '@/components/ui/display/status-badge'
import type { DataTableColumn } from '@/components/list/DataTable'
import type { UserExcludingPasswordHashWithRelations } from '@/api/generated/models'
import { getAccessLevelOptions } from '@/pages/Amministrazione/Utenti/schemas/userSchema'
import { getOptionLabel } from '@/shared/utils/convert/getOptionLabel'
import { cn } from '@/shared/lib/utils'
import i18n from '@/i18n'
import UserTableActions from '@/pages/Amministrazione/Utenti/components/UserTable/components/UserTableColumns/components/UserTableActions'

type BuildUserTableColumnsProps = {
  onEdit: (user: UserExcludingPasswordHashWithRelations) => void
  onDelete: (user: UserExcludingPasswordHashWithRelations) => void
}

export function buildUserTableColumns({
  onEdit,
  onDelete,
}: BuildUserTableColumnsProps): DataTableColumn<UserExcludingPasswordHashWithRelations>[] {
  const t = i18n.getFixedT(null, 'amministrazione')
  const accessLevelOptions = getAccessLevelOptions(t)

  return [
    {
      header: t('userTableColumns.name'),
      cell: (user) => (
        <span className="flex items-center gap-2 font-medium">
          <span
            title={user.calendarColor ? undefined : t('userTableColumns.noColor')}
            className={cn(
              'size-3 shrink-0 rounded-full',
              user.calendarColor ? '' : 'border border-dashed border-muted-foreground/50',
            )}
            style={user.calendarColor ? { backgroundColor: user.calendarColor } : undefined}
          />
          {user.fullName}
        </span>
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
