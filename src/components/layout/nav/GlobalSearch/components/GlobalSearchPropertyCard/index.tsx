import { MapPinIcon, UserIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import PropertyThumb from '@/components/layout/page/PropertyThumb'
import GlobalSearchPill from '@/components/layout/nav/GlobalSearch/components/GlobalSearchPill'
import { getStatusOptions } from '@/pages/crm/Imoveis/schemas/propertySchema'
import { getPropertyStatusColor } from '@/pages/crm/Imoveis/schemas/propertyStatusColors'
import { getOptionLabel } from '@/shared/utils/convert/getOptionLabel'
import type { SearchPropertyData } from '@/components/layout/types/searchTypes'

type GlobalSearchPropertyCardProps = {
  property: SearchPropertyData
  chip?: string
}

// Resultado de imóvel da busca global, no mesmo estilo do card da listagem de imóveis
function GlobalSearchPropertyCard({ property, chip }: GlobalSearchPropertyCardProps) {
  const { t } = useTranslation('imoveis')
  const statusLabel = getOptionLabel(getStatusOptions(t), property.status, '')

  return (
    <div className="flex w-full items-start gap-3">
      <PropertyThumb photoId={property.photoId} size="card" />

      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex flex-wrap items-center gap-x-2 text-xs">
          <span className="font-medium text-muted-foreground">
            {t('card.reference', { code: property.code })}
          </span>

          {statusLabel && (
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <span
                className={`size-2 rounded-full ${getPropertyStatusColor(property.status).dot}`}
              />
              {statusLabel}
            </span>
          )}
        </div>

        <p className="break-words text-sm font-semibold text-foreground sm:truncate">
          {property.title || property.code}
        </p>

        {property.location && (
          <p className="flex items-center gap-1 truncate text-xs text-muted-foreground">
            <MapPinIcon className="size-3.5 shrink-0" />
            <span className="min-w-0 truncate">{property.location}</span>
          </p>
        )}

        {property.owners.length > 0 && (
          <p className="flex items-center gap-1 truncate text-xs text-muted-foreground">
            <UserIcon className="size-3.5 shrink-0" />
            <span className="min-w-0 truncate">{property.owners.join(', ')}</span>
          </p>
        )}
      </div>

      {chip && (
        <span className="hidden sm:contents">
          <GlobalSearchPill>{chip}</GlobalSearchPill>
        </span>
      )}
    </div>
  )
}

export default GlobalSearchPropertyCard
