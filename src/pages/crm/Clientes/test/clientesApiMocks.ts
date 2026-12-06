import {
  getCommunicationOptOutControllerCreateMockHandler,
  getCommunicationOptOutControllerDeleteByIdMockHandler,
  getCommunicationOptOutControllerFindMockHandler,
  getPersonControllerCountMockHandler,
  getPersonControllerFindMockHandler,
  getPersonControllerFindResponseMock,
} from '@/api/generated/api.msw'
import type {
  CommunicationOptOutChannel,
  CommunicationOptOutWithRelations,
  PersonWithRelations,
} from '@/api/generated/models'
import type { DeleteInfo } from '@/pages/types/mswInfoTypes'
import { server } from '@/test'

type WhereClause = Record<string, string | { ilike?: string }>

type PersonFilter = {
  where?: Record<string, string | { ilike?: string } | WhereClause[]>
  limit?: number
  skip?: number
}

export function makePerson(overrides: Partial<PersonWithRelations>): PersonWithRelations {
  const [base] = getPersonControllerFindResponseMock()

  if (!base) throw new Error('Mock de pessoa vazio')

  return {
    ...base,
    email: null,
    phone: null,
    tertiaryPhone: null,
    pec: null,
    website: null,
    profession: null,
    lastName: null,
    nickname: null,
    ageRange: null,
    personType: 'individual',
    address: undefined,
    ...overrides,
  }
}

export function readFilter(url: string): PersonFilter {
  const raw = new URL(url).searchParams.get('filter')

  return raw ? (JSON.parse(raw) as PersonFilter) : {}
}

// Lista fixa de pessoas; paginação feita como o servidor (limit/skip) e contagem total
export function mockPeopleList(
  people: PersonWithRelations[],
  onFind?: (filter: PersonFilter) => void,
) {
  server.use(
    getPersonControllerFindMockHandler(({ request }) => {
      const filter = readFilter(request.url)

      onFind?.(filter)

      const skip = filter.skip ?? 0

      return people.slice(skip, skip + (filter.limit ?? people.length))
    }),
    getPersonControllerCountMockHandler({ count: people.length }),
  )
}

const OPT_OUT_DATE = '2030-01-01T00:00:00Z'

export function makeOptOut(
  data: { id: string; personId: string; channel: CommunicationOptOutChannel },
): CommunicationOptOutWithRelations {
  return { ...data, createdAt: OPT_OUT_DATE, updatedAt: OPT_OUT_DATE }
}

type OptOutBody = { personId: string; channel: CommunicationOptOutChannel; reason?: string }

// Opt-outs do Marketing: lista fixa e registro das gravações (POST) e remoções (DELETE)
export function mockOptOuts(optOuts: CommunicationOptOutWithRelations[] = []) {
  const calls = { created: [] as OptOutBody[], deleted: [] as string[] }

  server.use(
    getCommunicationOptOutControllerFindMockHandler(optOuts),
    getCommunicationOptOutControllerCreateMockHandler(async ({ request }) => {
      const body = (await request.json()) as OptOutBody

      calls.created.push(body)

      return makeOptOut({ id: 'new-opt-out', ...body })
    }),
    getCommunicationOptOutControllerDeleteByIdMockHandler(({ request }: DeleteInfo) => {
      calls.deleted.push(new URL(request.url).pathname.split('/').pop() ?? '')
    }),
  )

  return calls
}
