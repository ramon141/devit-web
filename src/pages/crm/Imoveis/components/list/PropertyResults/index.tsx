import { useTranslation } from 'react-i18next'
import PropertyCard from '@/pages/crm/Imoveis/components/list/PropertyCard'
import PropertyMapView from '@/pages/crm/Imoveis/components/list/PropertyMapView'
import PropertyTable from '@/pages/crm/Imoveis/components/list/PropertyTable'
import type { PropertyListState } from '@/pages/crm/Imoveis/hooks/usePropertyList'
import type { ViewMode } from '@/pages/crm/Imoveis/hooks/useViewMode'

type PropertyResultsProps = Pick<PropertyListState, 'properties' | 'isLoading' | 'mapParams'> & {
  viewMode: ViewMode
}

// Imóveis encontrados, no modo de exibição escolhido
function PropertyResults({ properties, isLoading, mapParams, viewMode }: PropertyResultsProps) {
  const { t } = useTranslation('imoveis')

  if (viewMode === 'map') return <PropertyMapView params={mapParams} />

  if (viewMode === 'table') return <PropertyTable properties={properties} isLoading={isLoading} />

  return (
    <div className="grid gap-3">
      {!isLoading && properties.length === 0 && (
        <p className="col-span-full py-8 text-center text-muted-foreground">{t('list.emptyCards')}</p>
      )}

      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  )
}

export default PropertyResults
