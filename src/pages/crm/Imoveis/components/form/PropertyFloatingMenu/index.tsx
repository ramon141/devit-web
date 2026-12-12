import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/display/button'

const MARGIN = 8
// Fica a cavalo entre o menu principal e o formulário, sem cobrir os itens de nenhum
const OFFSET = 34

type PropertyFloatingMenuProps = {
  sections: { value: string; label: string; icon: LucideIcon; locked?: boolean }[]
  activeValue: string
  onSelect: (value: string) => void
}

// Menu compacto que acompanha a altura do mouse; para enquanto o cursor está sobre ele
function PropertyFloatingMenu({ sections, activeValue, onSelect }: PropertyFloatingMenuProps) {
  const { t } = useTranslation('imoveis')
  const ref = useRef<HTMLElement>(null)
  const [top, setTop] = useState(MARGIN * 10)
  const [left, setLeft] = useState(MARGIN)

  useEffect(() => {
    function alignToForm() {
      const form = ref.current?.parentElement
      if (form) setLeft(Math.max(MARGIN, form.getBoundingClientRect().left - OFFSET))
    }

    function follow(event: MouseEvent) {
      const menu = ref.current
      if (!menu || (event.target instanceof Node && menu.contains(event.target))) return

      alignToForm()

      const max = window.innerHeight - menu.offsetHeight - MARGIN
      setTop(Math.max(MARGIN, Math.min(event.clientY - menu.offsetHeight / 2, max)))
    }

    alignToForm()
    window.addEventListener('mousemove', follow)

    return () => window.removeEventListener('mousemove', follow)
  }, [])

  return (
    <nav
      ref={ref}
      aria-label={t('formFields.floatingMenu')}
      style={{ top, left }}
      className="fixed z-40 hidden flex-col gap-1 rounded-xl border border-border bg-card p-1 shadow-lg lg:flex"
    >
      {sections.map((section) => (
        <Button
          key={section.value}
          type="button"
          size="icon-sm"
          variant={section.value === activeValue ? 'default' : 'ghost'}
          disabled={section.locked}
          title={section.label}
          aria-label={section.label}
          onClick={() => onSelect(section.value)}
        >
          <section.icon />
        </Button>
      ))}
    </nav>
  )
}

export default PropertyFloatingMenu
