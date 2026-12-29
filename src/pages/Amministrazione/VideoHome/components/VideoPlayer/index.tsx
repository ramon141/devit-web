import { useRef, useState } from 'react'
import { PauseIcon, PlayIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

type VideoPlayerProps = {
  src: string
  poster?: string
}

// Roda sozinho e sem som, como no site; o botão permite pausar
function VideoPlayer({ src, poster }: VideoPlayerProps) {
  const { t } = useTranslation('amministrazione')
  const videoRef = useRef<HTMLVideoElement>(null)
  const [paused, setPaused] = useState(false)
  const Icon = paused ? PlayIcon : PauseIcon

  function toggle() {
    const video = videoRef.current

    if (!video) return

    if (video.paused) void video.play()
    else video.pause()
  }

  return (
    <>
      {/* key={src}: trocar a fonte recarrega o vídeo em vez de manter o anterior */}
      <video
        key={src}
        ref={videoRef}
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
        className="absolute inset-0 size-full object-cover"
      />

      <button
        type="button"
        onClick={toggle}
        aria-label={t(paused ? 'videoHome.play' : 'videoHome.pause')}
        className="absolute right-3 bottom-3 z-10 flex size-10 cursor-pointer items-center
          justify-center rounded-full bg-black/50 text-white hover:bg-black/70"
      >
        <Icon className="size-4" />
      </button>
    </>
  )
}

export default VideoPlayer
