import type { useSendCampaign } from '@/pages/crm/Marketing/hooks/campaigns/useSendCampaign'

export type Campaign = ReturnType<typeof useSendCampaign>

export type SendResult = { sent: number; failed: number; skipped: number }
