import { propertyControllerUpdateById } from '@/api/generated/api'
import type { PropertyDraft } from '@/pages/crm/Imoveis/contexts/PropertyDraftContext'

// Um arquivo por envio: juntos no cadastro eles estouram o tamanho máximo aceito.
// Devolve os nomes dos que falharam; o imóvel já está salvo e não pode ser cadastrado de novo.
export async function uploadDraftFiles(
  propertyId: string,
  { photos, documents }: Pick<PropertyDraft, 'photos' | 'documents'>,
): Promise<string[]> {
  const uploads = [
    ...photos.map((photo) => ({ name: photo.originalName, data: { photos: [photo] } })),
    ...documents.map((document) => ({ name: document.originalName, data: { documents: [document] } })),
  ]
  const failed: string[] = []

  for (const { name, data } of uploads) {
    await propertyControllerUpdateById(propertyId, data).catch(() => failed.push(name))
  }

  return failed
}
