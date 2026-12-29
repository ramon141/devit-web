import { useTranslation } from 'react-i18next'
import { FlagIcon, InfoIcon } from 'lucide-react'
import { PropertyDetailRating, type PropertyWithRelations } from '@/api/generated/models'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/overlay/tooltip'
import PropertyCardActions from '@/pages/crm/Imoveis/components/list/PropertyCard/components/PropertyCardActions'
import { formatAmount } from '@/shared/utils/format/formatAmount'
import { lastChangeText, registrationText } from '@/shared/utils/property/propertyRegistration'

type PropertyCardAsideProps = {
  property: PropertyWithRelations
}

// Preço em destaque, ações e detalhes secundários (qualidade e histórico) em tooltip
function PropertyCardAside({ property }: PropertyCardAsideProps) {
  const { t } = useTranslation('imoveis')
  const price = property.salePrice ?? property.rentPrice
  const isGold = property.propertyDetail?.rating === PropertyDetailRating.gold
  const lastChange = lastChangeText(t, property)

  return (
    <div
      className="flex shrink-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-border pt-3
        @3xl:w-44 @3xl:flex-col @3xl:items-end @3xl:border-t-0 @3xl:pt-0"
    >
      <div className="@3xl:text-right">
        <p className="text-xl font-bold tracking-tight">{formatAmount(price)}</p>

        {property.condoFee != null && (
          <p className="text-xs text-muted-foreground">
            {t('card.condoFee', { value: formatAmount(property.condoFee) })}
          </p>
        )}
      </div>

      <div className="ml-auto flex items-center gap-0.5">
        <Tooltip>
          <TooltipTrigger
            render={
              <span className="flex size-7 items-center justify-center text-muted-foreground">
                <FlagIcon
                  className={isGold ? 'size-4 text-amber-500' : 'size-4'}
                  fill="currentColor"
                />
              </span>
            }
          />
          <TooltipContent>{t('card.quality')}</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger
            render={
              <span
                className="flex size-7 items-center justify-center text-muted-foreground"
                aria-label={t('card.history')}
              >
                <InfoIcon className="size-4" />
              </span>
            }
          />
          <TooltipContent>
            <p>{registrationText(t, property)}</p>
            {lastChange && <p>{lastChange}</p>}
          </TooltipContent>
        </Tooltip>

        <PropertyCardActions property={property} />
      </div>
    </div>
  )
}

export default PropertyCardAside
