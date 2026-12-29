import type { CommunicationTemplate } from '@/api/generated/models'
import { CHANNEL_TONES } from '@/pages/crm/Marketing/utils/channelTones'
import { htmlToText } from '@/pages/crm/Marketing/utils/htmlToText'
import { cn } from '@/shared/lib/utils'

interface MessagePreviewProps {
  template: CommunicationTemplate
}

// Imita a mensagem recebida: e-mail com assunto, WhatsApp como balão de conversa
function MessagePreview({ template }: MessagePreviewProps) {
  const isEmail = template.channel === 'email'

  return (
    <div
      className={cn(
        'h-28 flex-1 overflow-hidden rounded-lg p-3 text-sm',
        isEmail ? 'border bg-background' : cn(CHANNEL_TONES.whatsapp, 'rounded-tl-none')
      )}
    >
      {isEmail && template.subject && (
        <p className="mb-1 truncate border-b pb-1 font-medium">{template.subject}</p>
      )}

      <p className={cn('text-muted-foreground', isEmail ? 'line-clamp-3' : 'line-clamp-4')}>
        {htmlToText(template.body)}
      </p>
    </div>
  )
}

export default MessagePreview
