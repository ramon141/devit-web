import { useTranslation } from 'react-i18next'
import ExportMenu from '@/components/list/ExportMenu'
import PropertyNewButton from '@/pages/crm/Imoveis/components/list/PropertyNewButton'
import type { PropertyListState } from '@/pages/crm/Imoveis/hooks/usePropertyList'

type PropertyHeaderTitleProps = Pick<PropertyListState, 'where'>

// Título da tela (no celular ele já aparece na barra do topo) e ações da lista
function PropertyHeaderTitle({ where }: PropertyHeaderTitleProps) {
  const { t } = useTranslation('imoveis')

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div id="page-section-title" className="hidden min-w-0 lg:block">
        <h1 className="text-xl font-bold text-sidebar-foreground">{t('list.pageTitle')}</h1>
        <p className="text-sm text-sidebar-foreground/70">{t('list.pageDescription')}</p>
      </div>

      <div className="flex items-center gap-2 max-lg:w-full max-lg:justify-end">
        <ExportMenu path="/properties/export" params={{ filter: { where } }} className="bg-amber-50" />
        <PropertyNewButton />
      </div>
    </div>
  )
}

export default PropertyHeaderTitle
