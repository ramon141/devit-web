import { isAxiosError } from 'axios'
import { MutationCache, QueryClient, QueryClientProvider } from '@tanstack/react-query'
import AppRoutes from '@/app/routes'
import { TooltipProvider } from '@/components/ui/overlay/tooltip'
import { ToastProvider } from '@/app/contexts/ToastContext'
import QueryErrorToaster from '@/app/components/QueryErrorToaster'
import ToastViewport from '@/components/feedback/ToastViewport'
import UpdateBanner from '@/app/components/UpdateBanner'

const MAX_QUERY_RETRIES = 3

// Erros 4xx (ex.: registro inexistente) não mudam ao tentar de novo:
// repetir só atrasava a mensagem de "não encontrado" na tela
function shouldRetryQuery(failureCount: number, error: Error) {
  const status = isAxiosError(error) ? error.response?.status : undefined
  if (status && status >= 400 && status < 500) return false

  return failureCount < MAX_QUERY_RETRIES
}

const queryClient = new QueryClient({
  // toda gravação pode ter efeitos em outras telas (histórico, status do imóvel,
  // notificações, relatórios, contadores): invalida tudo; só as queries ativas recarregam
  mutationCache: new MutationCache({
    onSuccess: () => {
      queryClient.invalidateQueries()
    },
  }),
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: shouldRetryQuery,
      // dados dinâmicos: validade curta; estáveis sobrescrevem na própria query
      staleTime: 30 * 1000,
      gcTime: 10 * 60 * 1000,
    },
  },
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <TooltipProvider>
          <QueryErrorToaster />
          <AppRoutes />
          <ToastViewport />
          <UpdateBanner />
        </TooltipProvider>
      </ToastProvider>
    </QueryClientProvider>
  )
}

export default App
