import { useState } from 'react'
import { ImageIcon } from 'lucide-react'
import type { Attachment, PropertyPhoto } from '@/api/generated/models'
import CarouselControls from './CarouselControls'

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
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [brokenUrls, setBrokenUrls] = useState<string[]>([])
  const urls = photoUrls(photos).filter((url) => !brokenUrls.includes(url))
  const current = index < urls.length ? index : 0

  const url = urls[current]

  const slideClass = direction > 0 ? 'slide-in-from-right' : 'slide-in-from-left'

  const move = (step: number) => {
    setDirection(step)
    setIndex((current + step + urls.length) % urls.length)
  }

  return (
    <div
      className="relative flex h-36 w-full shrink-0 items-center justify-center
        overflow-hidden rounded-lg bg-muted sm:w-48"
    >
      {url ? (
        <img
          // A key recria a imagem e dispara a animação a cada troca
          key={url}
          src={url}
          alt={title}
          loading="lazy"
          decoding="async"
          // Arquivo ausente no armazenamento: passa para a próxima foto
          onError={() => setBrokenUrls((previous) => [...previous, url])}
          className={`h-full w-full object-cover animate-in fade-in duration-300
            motion-reduce:animate-none ${slideClass}`}
        />
      ) : (
        <ImageIcon className="size-8 text-muted-foreground/60" />
      )}

      {urls.length > 1 && (
        <CarouselControls current={current} total={urls.length} onMove={move} />
      )}
    </div>
  )
}

export default PropertyCardCarousel
