import { ShieldCheckIcon, UserCheckIcon, UsersIcon, UserXIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { UserAccessLevel } from '@/api/generated/models/userAccessLevel'
import StatTiles, { type StatTile } from '@/components/list/StatTiles'
import { useUserCounts } from '@/pages/Amministrazione/Utenti/hooks/useUserCounts'

function UserSummary() {
  const { t } = useTranslation('amministrazione')
  const { total, active, admins, isLoading } = useUserCounts(UserAccessLevel.admin)

  const stats: StatTile[] = [
    {
      label: t('userSummary.total'),
      value: total,
      icon: UsersIcon,
      tone: 'bg-accent text-amber-700',
    },
    {
      label: t('userSummary.active'),
      value: active,
      icon: UserCheckIcon,
      tone: 'bg-emerald-100 text-emerald-700',
    },
    {
      label: t('userSummary.inactive'),
      value: Math.max(total - active, 0),
      icon: UserXIcon,
      tone: 'bg-red-100 text-red-700',
    },
    {
      label: t('userSummary.admins'),
      value: admins,
      icon: ShieldCheckIcon,
      tone: 'bg-violet-100 text-violet-700',
    },
  ]

  return (
    <StatTiles
      stats={stats}
      isLoading={isLoading}
      className="mb-4 grid-cols-2 xl:grid-cols-4"
    />
  )
}

export default UserSummary
