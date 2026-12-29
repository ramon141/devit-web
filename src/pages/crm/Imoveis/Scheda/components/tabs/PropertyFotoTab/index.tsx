import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { StarIcon } from 'lucide-react'
import ConfirmDeleteButton from '@/components/feedback/ConfirmDeleteButton'
import { Button } from '@/components/ui/display/button'
import { Separator } from '@/components/ui/display/separator'
import SiteFieldBadge from '@/components/form/SiteFieldBadge'
import FileUpload from '@/components/files/FileUpload'
import PropertyFloorPlans from '@/pages/crm/Imoveis/Scheda/components/parts/PropertyFloorPlans'
import { usePropertyPhotos } from '@/pages/crm/Imoveis/Scheda/hooks/usePropertyPhotos'

type PhotoCardItem = {
  id?: string
  caption?: string | null
  cover?: boolean | null
  attachment?: { url?: string | null; originalName?: string | null } | null
}

type PhotoCardProps = {
  photo: PhotoCardItem
  onSetCover: (id: string) => void
  onRemove: (id: string) => void
}

function PhotoCard({ photo, onSetCover, onRemove }: PhotoCardProps) {
  const { t } = useTranslation('imoveis')

  return (
    <div className="relative overflow-hidden rounded-lg ring-1 ring-border">
      {photo.attachment?.url ? (
        <img
          src={photo.attachment.url}
          alt={photo.caption ?? ''}
          loading="lazy"
          decoding="async"
          className="aspect-video w-full object-cover"
        />
      ) : (
        <div className="aspect-video w-full bg-muted" />
      )}

      <div className="flex items-center justify-between gap-2 p-2">
        <span className="truncate text-xs text-muted-foreground">
          {photo.attachment?.originalName}
        </span>

        <div className="flex shrink-0 gap-1">
          <Button
            variant={photo.cover ? 'default' : 'ghost'}
            size="icon-sm"
            title={t('scheda.fotoTab.setCover')}
            onClick={() => photo.id && onSetCover(photo.id)}
          >
            <StarIcon className="size-4" />
          </Button>
          <ConfirmDeleteButton
            name={photo.attachment?.originalName ?? ''}
            onConfirm={() => photo.id && onRemove(photo.id)}
          />
        </div>
      </div>
    </div>
  )
}

type PropertyFotoTabProps = {
  propertyId: string
}

function PropertyFotoTab({ propertyId }: PropertyFotoTabProps) {
  const { t } = useTranslation('imoveis')
  const { photos, uploadFiles, removePhoto, setCover } = usePropertyPhotos(propertyId)
  const [pendingFiles, setPendingFiles] = useState<File[]>([])

  function handleChange(files: File[]) {
    setPendingFiles(files)
    if (files.length > 0) {
      uploadFiles(files)
      setPendingFiles([])
    }
  }

  return (
    <div className="grid gap-4">
      <p className="flex items-center gap-1 text-xs text-muted-foreground">
        <SiteFieldBadge siteField="photos" />
        {t('scheda.fotoTab.siteHint')}
      </p>

      <FileUpload
        label={t('scheda.fotoTab.uploadLabel')}
        value={pendingFiles}
        onChange={handleChange}
        accept="image/*"
        multiple
      />

      {photos.length === 0 ? (
        <p className="text-sm text-muted-foreground">{t('scheda.fotoTab.empty')}</p>
      ) : (
        <div className="grid grid-cols-2 gap-3 @sm:grid-cols-3 @2xl:grid-cols-5">
          {photos.map((photo) => (
            <PhotoCard key={photo.id} photo={photo} onSetCover={setCover} onRemove={removePhoto} />
          ))}
        </div>
      )}

      <Separator />

      {propertyId ? (
        <PropertyFloorPlans propertyId={propertyId} />
      ) : (
        <p className="text-sm text-muted-foreground">{t('scheda.floorPlans.saveFirst')}</p>
      )}
    </div>
  )
}

export default PropertyFotoTab
