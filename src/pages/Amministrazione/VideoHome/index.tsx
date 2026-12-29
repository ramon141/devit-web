import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { RotateCcwIcon } from 'lucide-react'
import { Button } from '@/components/ui/display/button'
import ConfirmPopup from '@/components/feedback/ConfirmPopup'
import HeaderTitle from '@/components/list/ListHeader/components/HeaderTitle'
import { useHomeVideo } from '@/pages/Amministrazione/VideoHome/hooks/useHomeVideo'
import VideoStage from '@/pages/Amministrazione/VideoHome/components/VideoStage'
import UploadPanel from '@/pages/Amministrazione/VideoHome/components/UploadPanel'
import { useVideoSelection } from '@/pages/Amministrazione/VideoHome/hooks/useVideoSelection'
import { useObjectUrl } from '@/shared/hooks/ui/useObjectUrl'

function VideoHome() {
  const { t } = useTranslation('amministrazione')
  const [confirmOpen, setConfirmOpen] = useState(false)
  const { video, isLoading, isBusy, publish, reset } = useHomeVideo()
  const selection = useVideoSelection()
  const previewUrl = useObjectUrl(selection.file)

  const resetButton = video && (
    <Button
      type="button"
      variant="outline"
      disabled={isBusy}
      onClick={() => setConfirmOpen(true)}
    >
      <RotateCcwIcon className="size-4" />
      {t('videoHome.resetButton')}
    </Button>
  )

  return (
    <div className="grid gap-4">
      <div className="rounded-2xl bg-linear-to-b from-sidebar-accent to-sidebar px-3 py-5 lg:px-6">
        <HeaderTitle actions={resetButton} />
      </div>

      <VideoStage
        currentUrl={video?.url ?? undefined}
        previewUrl={previewUrl ?? undefined}
        isLoading={isLoading}
      />

      <UploadPanel {...{ selection, isBusy, publish }} />

      <ConfirmPopup
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title={t('videoHome.resetTitle')}
        description={t('videoHome.resetDescription')}
        confirmLabel={t('videoHome.resetConfirm')}
        onConfirm={() => {
          reset()
          setConfirmOpen(false)
        }}
      />
    </div>
  )
}

export default VideoHome
