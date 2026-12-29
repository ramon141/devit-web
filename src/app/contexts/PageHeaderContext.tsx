import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { PageHeaderContext, emptyHeader } from '@/app/contexts/pageHeaderContextValue'
import type { PageHeader } from '@/app/contexts/pageHeaderContextValue'

// Permette all'AppLayout (dentro delle rotte) di comunicare titolo/descrizione
// alla Shell persistente (fuori dalle rotte), senza che la Sidebar rimonti ad ogni navigazione
function PageHeaderProvider({ children }: { children: ReactNode }) {
  const [header, setHeader] = useState<PageHeader>(emptyHeader)

  const [actionSlot, setActionSlot] = useState<HTMLElement | null>(null)

  const [bandSlot, setBandSlot] = useState<HTMLElement | null>(null)

  const value = useMemo(
    () => ({ header, setPageHeader: setHeader, actionSlot, setActionSlot, bandSlot, setBandSlot }),
    [header, actionSlot, bandSlot],
  )

  return <PageHeaderContext.Provider value={value}>{children}</PageHeaderContext.Provider>
}

export { PageHeaderProvider }
