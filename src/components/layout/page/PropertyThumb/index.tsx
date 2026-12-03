import { BuildingIcon, ImageIcon } from 'lucide-react'
import { cn } from '@/shared/lib/utils'

const API_URL = import.meta.env.VITE_APP_BASE_API_URL

type PropertyThumbProps = {
  photoId?: string | null
  // "card" é a miniatura grande usada nos resultados em formato de card
  size?: 'sm' | 'card'
}

// Foto de capa do imóvel, ou um ícone quando não há foto
function PropertyThumb({ photoId, size = 'sm' }: PropertyThumbProps) {
  if (size === 'card') {
    return (
      <div className="flex h-[72px] w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted">
        {photoId ? (
          <img
            src={`${API_URL}/public/attachments/${photoId}`}
            alt=""
            className="size-full object-cover"
          />
        ) : (
          <ImageIcon className="size-7 text-muted-foreground/60" />
        )}
      </div>
    )
  }

  if (photoId) {
    return (
      <img
        src={`${API_URL}/public/attachments/${photoId}`}
        alt=""
        className={cn('size-8 rounded-md object-cover')}
      />
    )
  }

  return <BuildingIcon className="size-6" />
}

export default PropertyThumb
