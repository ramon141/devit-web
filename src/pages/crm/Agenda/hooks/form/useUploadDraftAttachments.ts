import { useCalendarEventAttachmentControllerCreate } from '@/api/generated/api'
import { useAttachmentUpload } from '@/shared/hooks/ui/useAttachmentUpload'

// Um arquivo por envio: juntos no cadastro eles estouram o tamanho máximo aceito.
// Devolve os nomes dos que falharam; o compromisso já está salvo e não pode ser criado de novo.
export function useUploadDraftAttachments() {
  const { uploadFile } = useAttachmentUpload()
  const { mutateAsync: createLink } = useCalendarEventAttachmentControllerCreate()

  return async function uploadDraftAttachments(calendarEventId: string, files: File[]) {
    const failed: string[] = []

    for (const file of files) {
      try {
        const attachment = await uploadFile(file, 'calendar-event-attachments')
        await createLink({ data: { calendarEventId, attachmentId: attachment.id ?? '' } })
      } catch {
        failed.push(file.name)
      }
    }

    return failed
  }
}
