import { LayoutGridIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/display/button'
import { useCategoryKinds, type PropertyCategoryKind } from '@/pages/crm/Imoveis/hooks/form/useCategoryKinds'
import { categoryKindIcons } from '@/pages/crm/Imoveis/utils/categoryKindIcons'
import { getCategoryKindOptions } from '@/pages/crm/Imoveis/schemas/propertySchema'
import { cn } from '@/shared/lib/utils'

type PropertyKindTabsProps = {
  activeKind: PropertyCategoryKind | ''
  onChange: (kind: PropertyCategoryKind | '') => void
}

const TAB_CLASS = 'h-11 shrink-0 rounded-t-xl rounded-b-none border-0 px-4'
const ACTIVE_CLASS = 'bg-card font-semibold text-foreground hover:bg-card hover:text-foreground'
const IDLE_CLASS = 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'

// Só mostra abas dos `kind` que de fato têm categoria cadastrada — sem dado fake.
function PropertyKindTabs({ activeKind, onChange }: PropertyKindTabsProps) {
  const { t } = useTranslation('imoveis')
  const { kindsPresent } = useCategoryKinds()
  const labels = Object.fromEntries(getCategoryKindOptions(t).map((option) => [option.value, option.label]))
  const tabs = [
    { kind: '' as const, label: t('kindTabs.all'), icon: LayoutGridIcon },
    ...kindsPresent.map((kind) => ({ kind, label: labels[kind], icon: categoryKindIcons[kind] })),
  ]

  return (
    <div id="proprieta-kind-tabs" className="relative z-10 flex overflow-x-auto [scrollbar-width:none]">
      {tabs.map(({ kind, label, icon: KindIcon }) => (
        <Button
          key={kind}
          type="button"
          variant="ghost"
          aria-pressed={activeKind === kind}
          className={cn(TAB_CLASS, activeKind === kind ? ACTIVE_CLASS : IDLE_CLASS)}
          onClick={() => onChange(kind)}
        >
          <KindIcon data-icon="inline-start" />
          {label}
        </Button>
      ))}
    </div>
  )
}

export default PropertyKindTabs
