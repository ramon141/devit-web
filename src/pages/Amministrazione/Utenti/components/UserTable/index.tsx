import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import ConfirmPopup from '@/components/feedback/ConfirmPopup'
import DataTable from '@/components/list/DataTable'
import type { UserExcludingPasswordHashWithRelations } from '@/api/generated/models'
import { useAvatarUrls } from '@/pages/Amministrazione/Utenti/hooks/useAvatarUrls'
import { useDeleteUser } from '@/pages/Amministrazione/Utenti/hooks/useDeleteUser'
import { buildUserTableColumns } from '@/pages/Amministrazione/Utenti/components/UserTable/components/UserTableColumns'

type UserTableProps = {
  users: UserExcludingPasswordHashWithRelations[]
  isLoading: boolean
  onEdit: (user: UserExcludingPasswordHashWithRelations) => void
}

function UserTable({ users, isLoading, onEdit }: UserTableProps) {
  const { t } = useTranslation('amministrazione')
  const [deleteTarget, setDeleteTarget] =
    useState<UserExcludingPasswordHashWithRelations | null>(null)
  const { handleDelete } = useDeleteUser()
  const avatarUrls = useAvatarUrls(users)

  function confirmDelete() {
    if (deleteTarget?.id) handleDelete(deleteTarget.id)
    setDeleteTarget(null)
  }

  const columns = buildUserTableColumns({
    onEdit,
    onDelete: setDeleteTarget,
    avatarUrls,
  })

  return (
    <>
      <div id="utenti-table">
        <DataTable
          columns={columns}
          data={users}
          keyExtractor={(user) => user.id ?? ''}
          isLoading={isLoading}
          emptyMessage={t('userTable.empty')}
        />
      </div>

      <ConfirmPopup
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title={t('userTable.deleteTitle')}
        description={t('userTable.deleteDescription', { fullName: deleteTarget?.fullName })}
        variant="destructive"
        confirmLabel={t('userTable.deleteConfirm')}
        onConfirm={confirmDelete}
      />
    </>
  )
}

export default UserTable
