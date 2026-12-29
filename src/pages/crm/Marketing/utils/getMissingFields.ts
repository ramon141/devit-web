import { htmlToText } from './htmlToText'

export type MissingField = 'subjectLabel' | 'contentLabel'

// O e-mail vazio do editor ainda exporta HTML, por isso olha texto, imagem e link
function isBlankEmail(html: string) {
  return !htmlToText(html) && !/<(img|a)\b/i.test(html)
}

export function getMissingFields(isEmail: boolean, subject: string, content: string) {
  const missing: MissingField[] = []

  if (isEmail && !subject.trim()) missing.push('subjectLabel')

  if (isEmail ? isBlankEmail(content) : !content.trim()) missing.push('contentLabel')

  return missing
}
