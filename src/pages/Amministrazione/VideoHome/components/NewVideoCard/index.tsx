import { UploadIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/display/button'
import FileUpload from '@/components/files/FileUpload'
import { useObjectUrl } from '@/shared/hooks/ui/useObjectUrl'
import {
  HOME_VIDEO_MAX_MB,
  HOME_VIDEO_MAX_SECONDS,
  useVideoSelection,
} from '@/pages/Amministrazione/VideoHome/hooks/useVideoSelection'
import VideoPlayer from '@/pages/Amministrazione/VideoHome/components/VideoPlayer'

interface NewVideoCardProps {
  isBusy: boolean
  publish: (file: File, onDone: () => void) => void
}

function NewVideoCard({ isBusy, publish }: NewVideoCardProps) {
  const { t } = useTranslation('amministrazione')
  const selection = useVideoSelection()
  const previewUrl = useObjectUrl(selection.file)

  return (
    <section className="grid content-start gap-4 rounded-xl bg-card p-5 shadow-lg">
      <h2 className="font-semibold">{t('videoHome.newVideo')}</h2>

      <FileUpload
        value={selection.file ? [selection.file] : []}
        onChange={selection.select}
        accept="video/mp4"
        maxSizeMb={HOME_VIDEO_MAX_MB}
        error={selection.error}
        hint={t('videoHome.hint', { mb: HOME_VIDEO_MAX_MB, seconds: HOME_VIDEO_MAX_SECONDS })}
      />

      {previewUrl && (
        <>
          <p className="text-sm text-muted-foreground">{t('videoHome.previewNote')}</p>
          <VideoPlayer src={previewUrl} />
        </>
      )}

      <Button
        type="button"
        disabled={!selection.file || isBusy}
        onClick={() => selection.file && publish(selection.file, selection.clear)}
      >
        <UploadIcon className="size-4" />
        {t('videoHome.publishButton')}
      </Button>
    </section>
  )
}

export default NewVideoCard
