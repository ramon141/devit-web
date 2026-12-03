import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import devitLogo from '@/assets/logos/devit-logo.png'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/overlay/sheet'
import SidebarNav from '@/components/layout/nav/Sidebar/components/SidebarNav'
import { CRM_BASE_PATH } from '@/shared/lib/crmBasePath'

type MobileDrawerProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

// Sidebar do celular: gaveta que abre pela esquerda com o mesmo menu do desktop
function MobileDrawer({ open, onOpenChange }: MobileDrawerProps) {
  const { t } = useTranslation('common')

  function close() {
    onOpenChange(false)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="left"
        className="w-72 max-w-[85vw] gap-0 border-sidebar-border bg-sidebar text-sidebar-foreground"
      >
        <SheetHeader className="px-5 pt-6 pb-4">
          <SheetTitle className="sr-only">{t('sidebar.menu')}</SheetTitle>

          <Link to={CRM_BASE_PATH} onClick={close} className="flex">
            <img src={devitLogo} alt="Devit" className="h-8 w-auto" />
          </Link>
        </SheetHeader>

        <div
          className="thin-scrollbar flex-1 overflow-y-auto px-3"
          style={{ paddingBottom: 'calc(1rem + env(safe-area-inset-bottom))' }}
        >
          <SidebarNav expanded onNavigate={close} />
        </div>
      </SheetContent>
    </Sheet>
  )
}

export default MobileDrawer
