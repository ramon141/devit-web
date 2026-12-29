import { UploadIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/display/button'
import FileUpload from '@/components/files/FileUpload'
import {
  HOME_VIDEO_MAX_MB,
  HOME_VIDEO_MAX_SECONDS,
  type useVideoSelection,
} from '@/pages/Amministrazione/VideoHome/hooks/useVideoSelection'

interface UploadPanelProps {
  selection: ReturnType<typeof useVideoSelection>
  isBusy: boolean
  publish: (file: File, onDone: () => void) => void
}

function UploadPanel({ selection, isBusy, publish }: UploadPanelProps) {
  const { t } = useTranslation('amministrazione')
  const { file, error, select, clear } = selection

  return (
    <section className="grid gap-4 rounded-2xl bg-card p-5 ring-1 ring-border">
      <h2 className="font-semibold">{t('videoHome.newVideo')}</h2>

      <FileUpload
        value={file ? [file] : []}
        onChange={select}
        accept="video/mp4"
        maxSizeMb={HOME_VIDEO_MAX_MB}
        error={error}
        hint={t('videoHome.hint', { mb: HOME_VIDEO_MAX_MB, seconds: HOME_VIDEO_MAX_SECONDS })}
      />

      <Button
        type="button"
        className="justify-self-end"
        disabled={!file || isBusy}
        onClick={() => file && publish(file, clear)}
      >
        <UploadIcon className="size-4" />
        {t('videoHome.publishButton')}
      </Button>
    </section>
  )
}

export default UploadPanel
