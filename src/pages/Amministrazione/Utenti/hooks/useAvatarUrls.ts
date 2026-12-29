import { useAttachmentControllerFind } from '@/api/generated/api'
import type { UserExcludingPasswordHashWithRelations } from '@/api/generated/models'

// Uma consulta só para as fotos de todos os usuários da página
export function useAvatarUrls(users: UserExcludingPasswordHashWithRelations[]) {
  const ids = users.flatMap((user) => (user.avatarId ? [user.avatarId] : []))

  const { data: attachments } = useAttachmentControllerFind(
    { filter: { where: { id: { inq: ids } } } },
    { query: { enabled: ids.length > 0 } }
  )

  return new Map((attachments ?? []).map((file) => [file.id ?? '', file.url ?? '']))
}
