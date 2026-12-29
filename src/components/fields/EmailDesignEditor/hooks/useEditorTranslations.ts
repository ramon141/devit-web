import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { exportEmail } from '@/components/fields/EmailDesignEditor/utils/emailEditor'
import type { EmailEditorRef } from '@/components/fields/EmailDesignEditor/utils/emailEditor'
import itEditor from '@/i18n/locales/it/vendor/emailEditor.json'
import ptEditor from '@/i18n/locales/pt/vendor/emailEditor.json'

export function useEditorTranslations(editorRef: EmailEditorRef) {
  const { i18n } = useTranslation()
  const [language, setLanguage] = useState(i18n.language)
  const draftRef = useRef<string | null>(null)

  // Trocar o idioma recria o editor: guarda o desenho atual antes
  useEffect(() => {
    if (i18n.language === language) return

    exportEmail(editorRef).then((email) => {
      draftRef.current = email?.design ?? null
      setLanguage(i18n.language)
    })
  }, [i18n.language, language, editorRef])

  // O plano gratuito ignora a opção locale: sobrescreve os textos do idioma padrão
  const translations = { 'en-US': language === 'pt' ? ptEditor : itEditor }

  return { translations, draftRef }
}
