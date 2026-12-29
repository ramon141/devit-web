import { useTranslation } from 'react-i18next'

// Faixa pulsando na base da busca enquanto a lista carrega
function LoadingBar() {
  const { t } = useTranslation('common')

  return (
    <div role="status" className="absolute inset-x-0 bottom-0 h-1 animate-pulse bg-primary">
      <span className="sr-only">{t('listToolbar.loading')}</span>
    </div>
  )
}

export default LoadingBar
