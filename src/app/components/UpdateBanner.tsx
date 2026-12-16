import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { RefreshCwIcon, SparklesIcon } from 'lucide-react'
import { Button } from '@/components/ui/display/button'

const CHECK_INTERVAL_MS = 60 * 1000
const ENTRY_SCRIPT_PATTERN = /\/assets\/index-[\w-]+\.js/
// O aviso é só para quem trabalha no sistema, não para o visitante do site
const SYSTEM_PATH = '/gestionale'

// No desenvolvimento não existe arquivo em /assets: a verificação fica desligada
function getLoadedEntry() {
  const script = document.querySelector('script[type="module"][src*="/assets/index-"]')

  return script?.getAttribute('src')?.match(ENTRY_SCRIPT_PATTERN)?.[0]
}

async function hasNewVersion(loadedEntry: string) {
  const response = await fetch('/index.html', { cache: 'no-store' })
  if (!response.ok) return false

  const publishedEntry = (await response.text()).match(ENTRY_SCRIPT_PATTERN)?.[0]

  return !!publishedEntry && publishedEntry !== loadedEntry
}

function useNewVersion() {
  const [available, setAvailable] = useState(false)

  useEffect(() => {
    const loadedEntry = getLoadedEntry()
    if (!loadedEntry) return

    function check() {
      if (document.visibilityState !== 'visible' || !loadedEntry) return

      // sem rede não há o que avisar: tenta de novo na próxima volta
      hasNewVersion(loadedEntry).then(setAvailable, () => undefined)
    }

    check()
    const interval = setInterval(check, CHECK_INTERVAL_MS)
    document.addEventListener('visibilitychange', check)

    return () => {
      clearInterval(interval)
      document.removeEventListener('visibilitychange', check)
    }
  }, [])

  return available
}

function UpdateBanner() {
  const { t } = useTranslation('common')
  const available = useNewVersion()

  if (!available || !window.location.pathname.startsWith(SYSTEM_PATH)) return null

  return (
    <div
      role="status"
      className="fixed top-4 right-4 z-[99] flex w-[calc(100%-2rem)] max-w-sm items-start gap-3 rounded-xl bg-card p-4 shadow-md ring-1 ring-border"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary">
        <SparklesIcon className="size-5 text-white" />
      </span>

      <div className="grid min-w-0 justify-items-start gap-2">
        <p className="text-sm text-foreground">{t('update.message')}</p>
        <Button size="sm" className="text-white" onClick={() => window.location.reload()}>
          <RefreshCwIcon className="size-4" />
          {t('update.action')}
        </Button>
      </div>
    </div>
  )
}

export default UpdateBanner
