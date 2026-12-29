import { keepPreviousData } from '@tanstack/react-query'

// Listas paginadas: mantém a página anterior na tela enquanto a nova carrega
// A marca `isList` liga o aviso de carregamento do cabeçalho
export const KEEP_PREVIOUS_DATA = { query: { placeholderData: keepPreviousData, meta: { isList: true } } }

// Dados que quase não mudam (categorias, filiais, zonas): validade longa
export const STABLE_DATA = { query: { staleTime: 30 * 60 * 1000 } }
