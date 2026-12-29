import { useLayoutEffect } from 'react'
import { usePageHeader } from '@/app/hooks/usePageHeader'
import { Skeleton } from '@/components/ui/display/skeleton'

// Esqueleto exibido enquanto a tela é baixada pela primeira vez
function PageLoader() {
  const { setPageHeader } = usePageHeader()

  // apaga o título da tela anterior; a caixa do título mostra o esqueleto
  useLayoutEffect(() => {
    setPageHeader({ title: '' })
  }, [setPageHeader])

  return (
    <div aria-busy="true" className="grid gap-4 rounded-xl bg-card p-4 ring-1 ring-border">
      <Skeleton className="h-10 w-full sm:w-1/3" />

      {Array.from({ length: 5 }, (_, index) => (
        <Skeleton key={index} className="h-16 w-full" />
      ))}
    </div>
  )
}

export default PageLoader
