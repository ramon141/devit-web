import {
  Building2Icon,
  FactoryIcon,
  HardHatIcon,
  HouseIcon,
  LandPlotIcon,
  TagIcon,
  WarehouseIcon,
} from 'lucide-react'
import type { PropertyCategory } from '@/api/generated/models'

const KIND_ICONS = {
  residential: HouseIcon,
  commercial: Building2Icon,
  industrial: FactoryIcon,
  land: LandPlotIcon,
  attachment: WarehouseIcon,
  construction_site: HardHatIcon,
}

function CategoryNameCell({ category }: { category: PropertyCategory }) {
  const Icon = category.kind ? KIND_ICONS[category.kind] : TagIcon

  return (
    <span className="flex items-center gap-3">
      <span
        className="flex size-8 shrink-0 items-center justify-center rounded-lg
          bg-accent text-amber-700"
      >
        <Icon className="size-4" />
      </span>

      <span className="font-medium">{category.name}</span>
    </span>
  )
}

export default CategoryNameCell
