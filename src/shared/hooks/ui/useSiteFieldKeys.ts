import { usePublicSiteFieldsControllerFind } from '@/api/generated/api'
import { STABLE_DATA } from '@/shared/constants/ui/queryOptions'

// Campos do cadastro que vão para o site. A lista vem da API (fonte única, a mesma que
// o teste de privacidade confere contra a resposta pública): nada fica copiado aqui.
export function useSiteFieldKeys(): Set<string> {
  const { data } = usePublicSiteFieldsControllerFind(STABLE_DATA)

  return new Set((data ?? []).map((field) => field.key ?? ''))
}
