import type { RefObject } from 'react'
import type { EditorRef } from 'react-email-editor'

type UnlayerEditor = NonNullable<EditorRef['editor']>
type EmailDesign = Parameters<UnlayerEditor['loadDesign']>[0]

export type EmailEditorRef = RefObject<EditorRef | null>

export type EmailExport = {
  html: string
  design: string
}

// design é guardado serializado (string) no backend, no campo CommunicationTemplate.design
export function loadEmailDesign(editorRef: EmailEditorRef, design?: string | null) {
  const editor = editorRef.current?.editor

  if (!editor || !design) return

  editor.loadDesign(JSON.parse(design) as EmailDesign)
}

export function exportEmail(editorRef: EmailEditorRef): Promise<EmailExport | null> {
  const editor = editorRef.current?.editor

  if (!editor) return Promise.resolve(null)

  return new Promise((resolve) => {
    editor.exportHtml(({ html, design }) => {
      resolve({
        html,
        design: JSON.stringify(design),
      })
    })
  })
}
