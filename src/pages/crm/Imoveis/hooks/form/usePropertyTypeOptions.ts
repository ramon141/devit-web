import { useTranslation } from 'react-i18next'
import { usePropertyCategoryControllerFind, usePropertyTypeControllerFind } from '@/api/generated/api'
import type { SelectFieldOption } from '@/components/fields/SelectField'
import { STABLE_DATA } from '@/shared/constants/ui/queryOptions'

const PORTUGUESE = 'pt'

// Tipologias da categoria escolhida: só as do tipo (Residenziale, Commerciale...) dela.
// O valor gravado é o nome em italiano (o que o site mostra); o rótulo segue o idioma da tela.
export function usePropertyTypeOptions(categoryId: string, currentValue?: string) {
  const { i18n } = useTranslation()
  const isPortuguese = i18n.language === PORTUGUESE

  const { data: categories } = usePropertyCategoryControllerFind(
    { filter: { order: ['name ASC'] } },
    STABLE_DATA
  )

  const kind = categories?.find((category) => category.id === categoryId)?.kind

  const { data: types } = usePropertyTypeControllerFind(
    { filter: { where: { kind, active: true }, order: ['displayOrder ASC'] } },
    { query: { ...STABLE_DATA.query, enabled: Boolean(kind) } }
  )

  // Todas as tipologias (de qualquer tipo): distingue texto livre antigo de valor de outra categoria
  const { data: allTypes } = usePropertyTypeControllerFind(
    { filter: { where: { active: true } } },
    STABLE_DATA
  )

  const options: SelectFieldOption[] = (types ?? []).map((type) => ({
    value: type.nameIt,
    label: isPortuguese ? type.namePt : type.nameIt,
  }))

  const isKnownType = (allTypes ?? []).some((type) => type.nameIt === currentValue)
  const isListed = options.some((option) => option.value === currentValue)

  // Valor de outra categoria (ex.: Appartamento em Commerciale) não é mais válido e deve ser limpo
  const isOtherKindValue = Boolean(currentValue) && isKnownType && !isListed && options.length > 0

  // Texto livre antigo (fora de qualquer lista) continua aparecendo, para não ser perdido ao salvar
  const hasLegacyValue = Boolean(currentValue) && !isKnownType && Boolean(allTypes)

  if (hasLegacyValue && options.length) options.push({ value: currentValue ?? '', label: currentValue ?? '' })

  return { options, hasTypes: Boolean(kind) && options.length > 0, isOtherKindValue }
}
