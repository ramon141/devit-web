import { describe, expect, it } from 'vitest'
import {
  getSystemLogControllerFindMockHandler,
  getSystemLogControllerGetEntitiesMockHandler,
  getSystemLogControllerGetRoutesMockHandler,
  getUserControllerFindMockHandler,
} from '@/api/generated/api.msw'
import type { SystemLog } from '@/api/generated/models'
import { screen, server } from '@/test'
import { renderAdmin } from '@/pages/Amministrazione/test/adminTestUtils'
import Audit from '@/pages/Amministrazione/Audit'
import { buildLogParams, emptyLogFilters } from '@/pages/Amministrazione/Audit/hooks/logParams'

function serveLogs(logs: SystemLog[]) {
  server.use(
    getSystemLogControllerFindMockHandler({ data: logs, total: logs.length }),
    getSystemLogControllerGetEntitiesMockHandler(['Property']),
    getSystemLogControllerGetRoutesMockHandler(['/properties']),
    getUserControllerFindMockHandler([]),
  )
}

describe('Tela de logs', () => {
  it('mostra quem fez a ação e a rota', async () => {
    serveLogs([{ id: 1, userEmail: 'mario@devit.com', method: 'POST', path: '/properties' }])
    renderAdmin(<Audit />)

    expect(await screen.findByText('mario@devit.com')).toBeInTheDocument()
    expect(screen.getByText('POST /properties')).toBeInTheDocument()
  })

  it('sem registros mostra a mensagem de vazio', async () => {
    serveLogs([])
    renderAdmin(<Audit />)

    expect(await screen.findByText('Nessun log trovato.')).toBeInTheDocument()
  })

  it('envia só os filtros preenchidos', () => {
    const params = buildLogParams({ ...emptyLogFilters, type: ['ERROR', 'AUDIT'], statusCodes: ['401', '422'] })

    expect(JSON.parse(JSON.stringify(params))).toEqual({ type: 'ERROR,AUDIT', statusCodes: '401,422' })
  })
})
