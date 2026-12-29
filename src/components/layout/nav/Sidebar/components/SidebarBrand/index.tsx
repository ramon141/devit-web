import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import devitLogo from '@/assets/logos/devit-logo.png'
import devitFavicon from '@/assets/logos/devit-favicon.png'
import { cn } from '@/shared/lib/utils'
import { CRM_BASE_PATH } from '@/shared/lib/crmBasePath'

type SidebarBrandProps = {
  expanded: boolean
  open: boolean
  onToggle: () => void
}

// Topo da sidebar: logo e botão que abre/fecha (fixa) o menu
function SidebarBrand({ expanded, open, onToggle }: SidebarBrandProps) {
  const { t } = useTranslation('common')
  const label = open ? t('sidebar.collapseMenu') : t('sidebar.expandMenu')

  return (
    <div className={cn('mb-4 flex h-10 items-center', expanded ? 'justify-between px-1' : 'justify-center')}>
      <Link to={CRM_BASE_PATH} className="flex">
        <img
          src={expanded ? devitLogo : devitFavicon}
          alt="Devit"
          className={expanded ? 'h-8 w-auto' : 'size-9 rounded-lg'}
        />
      </Link>

      {expanded && (
        <button
          type="button"
          onClick={onToggle}
          title={label}
          className="flex size-8 cursor-pointer items-center justify-center rounded-lg bg-white/10 text-sidebar-foreground transition-colors hover:bg-primary hover:text-sidebar-primary-foreground"
        >
          {open ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
          <span className="sr-only">{label}</span>
        </button>
      )}
    </div>
  )
}

export default SidebarBrand
