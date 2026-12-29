import EmailEditor from 'react-email-editor'
import { useEditorTranslations } from '@/components/fields/EmailDesignEditor/hooks/useEditorTranslations'
import { loadEmailDesign } from '@/components/fields/EmailDesignEditor/utils/emailEditor'
import type { EmailEditorRef } from '@/components/fields/EmailDesignEditor/utils/emailEditor'

const EDITOR_MIN_HEIGHT = '65vh'
const EDITOR_CUSTOM_CSS = ['.blockbuilder-branding { display: none !important; }']
// Medidas do rodapé de marca do painel lateral do Unlayer (1.468.0)
const BRANDING_WIDTH = 425
const BRANDING_HEIGHT = 50
const BRANDING_BACKGROUND = '#f9f9f9'

type EmailDesignEditorProps = {
  editorRef: EmailEditorRef
  design?: string | null
}

function EmailDesignEditor({ editorRef, design }: EmailDesignEditorProps) {
  const { translations, draftRef } = useEditorTranslations(editorRef)

  return (
    <div className="overflow-x-auto">
      {/* Em tela estreita o editor mantém largura utilizável e rola na horizontal */}
      <div className="relative min-w-[720px] lg:min-w-0">
        <EmailEditor
          ref={editorRef}
          minHeight={EDITOR_MIN_HEIGHT}
          options={{ translations, customCSS: EDITOR_CUSTOM_CSS }}
          onReady={() => loadEmailDesign(editorRef, draftRef.current ?? design)}
        />

        {/* O editor roda em iframe de outro domínio, então o customCSS acima só vale
            com projeto Unlayer pago: essa faixa cobre o rodapé de marca do painel */}
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 right-0"
          style={{ width: BRANDING_WIDTH, height: BRANDING_HEIGHT, background: BRANDING_BACKGROUND }}
        />
      </div>
    </div>
  )
}

export default EmailDesignEditor
