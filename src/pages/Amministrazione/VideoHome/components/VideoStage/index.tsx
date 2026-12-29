import { useTranslation } from 'react-i18next'
import { useSiteDict } from '@/shared/lib/site/dict'
import { cn } from '@/shared/lib/utils'
import VideoPlayer from '@/pages/Amministrazione/VideoHome/components/VideoPlayer'

const DEFAULT_VIDEO_URL = '/video/hero-loop-1080.webm'
const DEFAULT_POSTER_URL = '/video/hero-poster.jpg'

interface VideoStageProps {
  currentUrl?: string
  previewUrl?: string
  isLoading: boolean
}

// Imita a abertura do site: o vídeo com o título por cima, como o visitante vê
function VideoStage({ currentUrl, previewUrl, isLoading }: VideoStageProps) {
  const { t } = useTranslation('amministrazione')
  const { dict } = useSiteDict()
  const currentKey = currentUrl ? 'videoHome.currentCustom' : 'videoHome.currentDefault'

  return (
    <section className="overflow-hidden rounded-2xl bg-card shadow-lg ring-1 ring-border">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
        <h2 className="font-semibold">{t(previewUrl ? 'videoHome.previewNote' : currentKey)}</h2>

        <span
          className={cn(
            'rounded-full px-3 py-1 text-xs font-semibold',
            previewUrl ? 'bg-accent text-amber-700' : 'bg-emerald-100 text-emerald-700'
          )}
        >
          {t(previewUrl ? 'videoHome.preview' : 'videoHome.live')}
        </span>
      </div>

      <div className="relative aspect-video max-h-[60vh] w-full bg-black lg:aspect-21/9">
        {!isLoading && (
          <VideoPlayer
            src={previewUrl ?? currentUrl ?? DEFAULT_VIDEO_URL}
            poster={previewUrl ? undefined : DEFAULT_POSTER_URL}
          />
        )}

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 flex flex-col justify-end
            bg-linear-to-t from-black/70 to-transparent p-5 pr-16 lg:p-8"
        >
          <p className="max-w-[18ch] text-2xl leading-tight font-bold text-white lg:text-4xl">
            {dict.home.heroTitle} {dict.home.heroTitleEm}
          </p>
        </div>
      </div>
    </section>
  )
}

export default VideoStage
