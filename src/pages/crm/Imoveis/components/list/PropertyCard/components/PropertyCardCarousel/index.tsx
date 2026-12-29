import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ChevronLeftIcon, ChevronRightIcon, ImageIcon } from 'lucide-react'
import { Button } from '@/components/ui/display/button'
import type { Attachment, PropertyPhoto } from '@/api/generated/models'

type PropertyCardCarouselProps = {
  photos?: (PropertyPhoto & { attachment?: Attachment })[]
  title?: string
}

// Capa primeiro, depois as demais fotos
function photoUrls(photos: PropertyCardCarouselProps['photos'] = []) {
  return [...photos]
    .sort((a, b) => Number(!!b.cover) - Number(!!a.cover))
    .flatMap((photo) => photo.attachment?.url ?? [])
}

function PropertyCardCarousel({ photos, title }: PropertyCardCarouselProps) {
  const { t } = useTranslation('imoveis')
  const [index, setIndex] = useState(0)
  const urls = photoUrls(photos)
  const current = index < urls.length ? index : 0

  const move = (step: number) => setIndex((current + step + urls.length) % urls.length)

  return (
    <div
      className="relative flex h-36 w-full shrink-0 items-center justify-center
        overflow-hidden rounded-lg bg-muted sm:w-48"
    >
      {urls.length > 0 ? (
        <img
          src={urls[current]}
          alt={title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      ) : (
        <ImageIcon className="size-8 text-muted-foreground/60" />
      )}

      {urls.length > 1 && (
        <>
          <Button
            variant="secondary"
            size="icon-sm"
            className="absolute left-1"
            aria-label={t('list.previousPhoto')}
            onClick={() => move(-1)}
          >
            <ChevronLeftIcon className="size-4" />
          </Button>

          <Button
            variant="secondary"
            size="icon-sm"
            className="absolute right-1"
            aria-label={t('list.nextPhoto')}
            onClick={() => move(1)}
          >
            <ChevronRightIcon className="size-4" />
          </Button>

          <span className="absolute bottom-1 rounded-full bg-black/60 px-2 text-xs text-white">
            {current + 1}/{urls.length}
          </span>
        </>
      )}
    </div>
  )
}

export default PropertyCardCarousel
