import { Menu } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import GlobalSearch from '@/components/layout/nav/GlobalSearch'
import HeaderActions from '@/components/layout/header/HeaderActions'
import SessionInfo from '@/components/layout/header/SessionInfo'
import { Button } from '@/components/ui/display/button'
import { useSidebar } from '@/components/layout/context/sidebarContext'

// Barra superior fixa: botão do menu, busca, usuário e ações
function DesktopHeader() {
  const { t } = useTranslation('common')
  const { open, toggleOpen } = useSidebar()
  const label = open ? t('sidebar.collapseMenu') : t('sidebar.expandMenu')

  return (
    <div className="mt-4 mb-4 hidden h-16 shrink-0 items-center gap-3 rounded-xl bg-card px-4 ring-1 ring-border lg:flex">
      <div className="shrink-0">
        <Button
          variant="ghost"
          size="icon"
          title={label}
          aria-label={label}
          onClick={toggleOpen}
        >
          <Menu className="size-4.5" />
        </Button>
      </div>

      <div className="flex min-w-0 flex-1 justify-center">
        <GlobalSearch />
      </div>

      <div className="flex min-w-0 shrink items-center justify-end gap-3">
        <SessionInfo className="min-w-0 max-w-48 text-right xl:max-w-56" />
        <HeaderActions hideSearch className="flex items-center gap-1" />
      </div>
    </div>
  )
}

export default DesktopHeader
