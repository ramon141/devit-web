import type { TFunction } from 'i18next'

import { NotificationWithRelationsType } from '@/api/generated/models/notificationWithRelationsType'
import type { Notification } from '@/api/generated/models'
import { CRM_BASE_PATH } from '@/shared/lib/crmBasePath'

export const NOTIFICATION_POPOVER_LIMIT = 5

// Chaves derivadas do enum gerado pelo orval — não podem divergir do backend.
export function getNotificationTypeLabels(
  t: TFunction<'common'>,
): Record<string, string> {
  return Object.fromEntries(
    Object.values(NotificationWithRelationsType).map(type => [
      type,
      t(`notificationType.${type}`),
    ]),
  )
}

const NOTIFICATION_ENTITY_LEAD = 'Lead'

export const LEAD_ID_SEARCH_PARAM = 'leadId'

const NOTIFICATION_ENTITY_PROPERTY = 'Property'

// Texto do link: avisos de imóvel abrem o imóvel, os demais abrem a richiesta
export function getNotificationLinkLabelKey(
  notification: Pick<Notification, 'entityType'>,
): 'openProperty' | 'openLead' {
  return notification.entityType === NOTIFICATION_ENTITY_PROPERTY ? 'openProperty' : 'openLead'
}

// Avisos ligados a uma richiesta ou a um imóvel abrem direto o cadastro
export function getNotificationLink(
  notification: Pick<Notification, 'entityId' | 'entityType'>,
): string | null {
  if (!notification.entityId) return null

  if (notification.entityType === NOTIFICATION_ENTITY_PROPERTY) {
    return `${CRM_BASE_PATH}/proprieta/${notification.entityId}`
  }

  if (notification.entityType !== NOTIFICATION_ENTITY_LEAD) return null

  return `${CRM_BASE_PATH}/clienti/richieste?${LEAD_ID_SEARCH_PARAM}=${notification.entityId}`
}
