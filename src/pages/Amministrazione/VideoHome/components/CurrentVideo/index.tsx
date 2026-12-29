import { useTranslation } from 'react-i18next'
import VideoPlayer from '@/pages/Amministrazione/VideoHome/components/VideoPlayer'

const DEFAULT_VIDEO_URL = '/video/hero-loop-1080.webm'
const DEFAULT_POSTER_URL = '/video/hero-poster.jpg'

interface CurrentVideoProps {
  url?: string
  isLoading: boolean
}

function CurrentVideo({ url, isLoading }: CurrentVideoProps) {
  const { t } = useTranslation('amministrazione')

  return (
    <section className="grid content-start gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-semibold text-sidebar-foreground">
          {url ? t('videoHome.currentCustom') : t('videoHome.currentDefault')}
        </h2>

        <span
          className="flex items-center gap-2 rounded-full bg-accent px-3 py-1
            text-xs font-semibold text-amber-700"
        >
          <span className="size-2 rounded-full bg-emerald-500" />
          {t('videoHome.live')}
        </span>
      </div>

      {isLoading ? (
        <div className="aspect-video w-full animate-pulse rounded-xl bg-white/10" />
      ) : (
        <VideoPlayer src={url ?? DEFAULT_VIDEO_URL} poster={DEFAULT_POSTER_URL} />
      )}
    </section>
  )
}

export default CurrentVideo
