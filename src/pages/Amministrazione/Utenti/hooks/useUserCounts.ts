import { useUserControllerCount } from '@/api/generated/api'
import type { UserAccessLevel } from '@/api/generated/models/userAccessLevel'

export function useUserCounts(adminLevel: UserAccessLevel) {
  const total = useUserControllerCount()
  const active = useUserControllerCount({ where: { active: true } })
  const admins = useUserControllerCount({ where: { accessLevel: adminLevel } })

  return {
    total: total.data?.count ?? 0,
    active: active.data?.count ?? 0,
    admins: admins.data?.count ?? 0,
    isLoading: total.isLoading || active.isLoading || admins.isLoading,
  }
}
