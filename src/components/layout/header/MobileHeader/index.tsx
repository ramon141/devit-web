import { useState } from 'react'
import { MenuIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/display/button'
import HeaderActions from '@/components/layout/header/HeaderActions'
import SessionInfo from '@/components/layout/header/SessionInfo'
import MobileDrawer from '@/components/layout/nav/MobileDrawer'

type MobileHeaderProps = {
  title: string
}

const ACTIONS_CLASS = [
  'flex items-center text-sidebar-foreground',
  '[&_button]:text-sidebar-foreground',
  '[&_button:hover]:bg-sidebar-accent [&_button:hover]:text-sidebar-accent-foreground',
].join(' ')

// Header do celular: menu (abre a sidebar), título da tela e ações em ícones
function MobileHeader({ title }: MobileHeaderProps) {
  const { t } = useTranslation('common')
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header
      className="flex items-center gap-1 bg-sidebar px-2 lg:hidden"
      style={{
        height: 'calc(56px + env(safe-area-inset-top))',
        paddingTop: 'env(safe-area-inset-top)',
      }}
    >
      <Button
        variant="ghost"
        size="icon"
        aria-label={t('sidebar.menu')}
        onClick={() => setMenuOpen(true)}
        className="shrink-0 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
      >
        <MenuIcon className="size-5" />
      </Button>

      <h1 className="min-w-0 flex-1 truncate px-1 text-base font-semibold text-sidebar-foreground">
        {title}
      </h1>

      <div className="flex shrink-0 items-center">
        <HeaderActions compactSearch className={ACTIONS_CLASS} />
        <SessionInfo avatarOnly />
      </div>

      <MobileDrawer open={menuOpen} onOpenChange={setMenuOpen} />
    </header>
  )
}

export default MobileHeader
