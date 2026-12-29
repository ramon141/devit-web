// DOMParser não executa scripts nem carrega imagens do conteúdo
export function htmlToText(html: string) {
  const spaced = html.replace(/<\/(p|div|h\d|li|td|tr)>|<br\s*\/?>/gi, '$& ')
  const document = new DOMParser().parseFromString(spaced, 'text/html')

  document.querySelectorAll('style, script').forEach((node) => node.remove())

  return document.body.textContent?.replace(/\s+/g, ' ').trim() ?? ''
}
