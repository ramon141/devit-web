import { SearchIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

// Lupa "procurando": anda em círculo no lugar da lupa parada enquanto a lista carrega
function SearchingIcon() {
  const { t } = useTranslation('common')

  return (
    <span role="status" className="shrink-0">
      <SearchIcon className="size-4 animate-searching text-amber-700" />
      <span className="sr-only">{t('listToolbar.loading')}</span>
    </span>
  )
}

export default SearchingIcon
