import { CircleCheckIcon, CircleOffIcon, TagsIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { usePropertyCategoryControllerCount } from '@/api/generated/api'
import StatTiles, { type StatTile } from '@/components/list/StatTiles'

function CategorySummary() {
  const { t } = useTranslation('amministrazione')
  const total = usePropertyCategoryControllerCount()
  const active = usePropertyCategoryControllerCount({ where: { active: true } })
  const totalCount = total.data?.count ?? 0
  const activeCount = active.data?.count ?? 0

  const stats: StatTile[] = [
    {
      label: t('categorySummary.total'),
      value: totalCount,
      icon: TagsIcon,
      tone: 'bg-accent text-amber-700',
    },
    {
      label: t('categorySummary.active'),
      value: activeCount,
      icon: CircleCheckIcon,
      tone: 'bg-emerald-100 text-emerald-700',
    },
    {
      label: t('categorySummary.inactive'),
      value: Math.max(totalCount - activeCount, 0),
      icon: CircleOffIcon,
      tone: 'bg-red-100 text-red-700',
    },
  ]

  return (
    <StatTiles
      stats={stats}
      isLoading={total.isLoading || active.isLoading}
      className="mb-4 sm:grid-cols-3"
    />
  )
}

export default CategorySummary
