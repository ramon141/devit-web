import { useTranslation } from 'react-i18next'
import { Share2Icon } from 'lucide-react'
import { Button } from '@/components/ui/display/button'
import { ACTION_COLORS } from '@/shared/lib/actionColors'
import { useToast } from '@/app/hooks/useToast'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/overlay/tooltip'
import { SITE_PATHS } from '@/shared/lib/site/paths'
import { getSiteVisibility } from '@/pages/crm/Imoveis/Scheda/preview/buildSitePreview'
import type { PropertyWithRelations } from '@/api/generated/models'

type PropertyShareButtonProps = {
  property: PropertyWithRelations
  variant?: 'outline' | 'ghost'
}

function PropertyShareButton({ property, variant = 'outline' }: PropertyShareButtonProps) {
  const { t } = useTranslation('imoveis')
  const { toastPromise } = useToast()

  // Imóveis antigos sem slug ainda abrem pelo id
  const slug = property.slug ?? property.id

  const visibility = getSiteVisibility(property.status ?? '', property.publishedOnSite ?? false)
  const canShare = visibility === 'visible' && !!slug

  function handleCopy() {
    if (!canShare) return

    const url = `${window.location.origin}${SITE_PATHS.property(slug)}`

    toastPromise(navigator.clipboard.writeText(url), {
      pending: t('card.share.pending'),
      success: t('card.share.success'),
      error: t('card.share.error'),
    })
  }

  if (!canShare) {
    const reason = visibility === 'visible' ? 'notPublished' : visibility

    return (
      <Tooltip>
        <TooltipTrigger render={<span className="inline-flex" />}>
          <Button variant={variant} size="icon-sm" disabled aria-label={t(`card.share.${reason}`)}>
            <Share2Icon className="size-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent className="max-w-xs">{t(`card.share.${reason}`)}</TooltipContent>
      </Tooltip>
    )
  }

  return (
    <Button variant={variant} size="icon-sm" title={t('card.share.title')} onClick={handleCopy}>
      <Share2Icon className="size-4" color={ACTION_COLORS.share} />
    </Button>
  )
}

export default PropertyShareButton
