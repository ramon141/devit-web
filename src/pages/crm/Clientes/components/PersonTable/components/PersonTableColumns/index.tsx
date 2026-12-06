import type { TFunction } from 'i18next'
import { Badge } from '@/components/ui/display/badge'
import type { DataTableColumn } from '@/components/list/DataTable'
import type { PersonWithRelations } from '@/api/generated/models'
import { formatPhone } from '@/shared/utils/format/formatPhone'
import { getPersonRoleColor } from '@/pages/crm/Clientes/schemas/personRoleColors'
import { getPersonRoleOptions } from '@/pages/crm/Clientes/schemas/personSchema'
import PersonActionsMenu, {
  type PersonActionHandlers,
} from '@/pages/crm/Clientes/components/PersonActionsMenu'
import { getOptionLabel } from '@/shared/utils/convert/getOptionLabel'
import BrokerChip from '@/components/fields/BrokerChip'
import { buildRecordDateColumns } from '@/components/list/recordDateColumns'

type BuildPersonTableColumnsProps = {
  t: TFunction<'clientes'>
  handlers: PersonActionHandlers
}

export function buildPersonTableColumns({
  t,
  handlers,
}: BuildPersonTableColumnsProps): DataTableColumn<PersonWithRelations>[] {
  const personRoleOptions = getPersonRoleOptions(t)

  return [
    {
      header: t('personTableColumns.name'),
      cell: (person) => <span className="font-medium">{person.name}</span>,
    },
    {
      header: t('personTableColumns.role'),
      cell: (person) => (
        <Badge className={getPersonRoleColor(person.role).badge}>
          {getOptionLabel(personRoleOptions, person.role)}
        </Badge>
      ),
    },
    { header: t('personTableColumns.email'), cell: (person) => person.email ?? '—' },
    { header: t('personTableColumns.phone'), cell: (person) => (person.phone ? formatPhone(person.phone) : '—') },
    {
      header: t('personTableColumns.responsibleBroker'),
      cell: (person) => <BrokerChip broker={person.responsibleBroker} />,
    },
    ...buildRecordDateColumns<PersonWithRelations>(t),
    {
      header: t('personTableColumns.actions'),
      headerClassName: 'w-24 text-right',
      cellClassName: 'text-right',
      isActions: true,
      cell: (person) => <PersonActionsMenu person={person} {...handlers} />,
    },
  ]
}
