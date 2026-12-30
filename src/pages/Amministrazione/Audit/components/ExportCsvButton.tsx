import { useState } from 'react'
import { DownloadIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useToast } from '@/app/hooks/useToast'
import { systemLogExportControllerExportCsv } from '@/api/generated/api'
import type { SystemLogControllerFindParams } from '@/api/generated/models'
import { Button } from '@/components/ui/display/button'
import { getErrorMessageFromRequest } from '@/shared/utils/errors/getErrorMessageFromRequest'

const FILE_NAME = 'log-di-sistema.csv'

async function downloadCsv(params: SystemLogControllerFindParams) {
  const url = URL.createObjectURL(await systemLogExportControllerExportCsv(params))
  const link = document.createElement('a')

  link.href = url
  link.download = FILE_NAME
  link.click()
  URL.revokeObjectURL(url)
}

function ExportCsvButton({ params }: { params: SystemLogControllerFindParams }) {
  const { t } = useTranslation('amministrazione')
  const { toastPromise } = useToast()
  const [isExporting, setIsExporting] = useState(false)

  function handleExport() {
    setIsExporting(true)

    toastPromise(downloadCsv(params).finally(() => setIsExporting(false)), {
      pending: t('auditExport.pending'),
      success: t('auditExport.success'),
      error: (error) => getErrorMessageFromRequest(error),
    })
  }

  return (
    <Button id="audit-export" disabled={isExporting} onClick={handleExport}>
      <DownloadIcon className="size-4" />
      {t('auditExport.label')}
    </Button>
  )
}

export default ExportCsvButton
