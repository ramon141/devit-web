// Barrel dos utilitários de teste. Importe daqui em vez de caçar caminhos:
//   import { renderWithProviders, server, apiError } from '@/test'
export * from '@testing-library/react'
export { default as userEvent } from '@testing-library/user-event'
export { renderWithProviders } from './render/renderWithProviders'
export { renderHookWithProviders } from './render/renderHookWithProviders'
export { createTestQueryClient } from './render/queryClient'
export { server } from './mocks/server'
export { apiError, apiNetworkError, apiPending } from './mocks/apiMocks'
