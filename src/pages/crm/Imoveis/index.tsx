import { useTranslation } from 'react-i18next'
import AppLayout from '@/components/layout/shell/AppLayout'
import TablePagination from '@/components/list/TablePagination'
import PropertyListHeader from '@/pages/crm/Imoveis/components/list/PropertyListHeader'
import PropertyResults from '@/pages/crm/Imoveis/components/list/PropertyResults'
import PropertyTour from '@/pages/crm/Imoveis/components/list/PropertyTour'
import PropertyViewToolbar from '@/pages/crm/Imoveis/components/list/PropertyViewToolbar'
import { usePropertyList } from '@/pages/crm/Imoveis/hooks/usePropertyList'
import { useViewMode } from '@/pages/crm/Imoveis/hooks/useViewMode'

function Imoveis() {
  const { t } = useTranslation('imoveis')
  const [viewMode, setViewMode] = useViewMode()
  const list = usePropertyList()

  return (
    <AppLayout title={t('list.pageTitle')} description={t('list.pageDescription')} hideTitleBox>
      <PropertyTour />

      <PropertyListHeader
        search={list.search}
        onSearchChange={list.onSearchChange}
        filters={list.filters}
        setFilters={list.setFilters}
        where={list.where}
      />

      <PropertyViewToolbar totalItems={list.totalItems} viewMode={viewMode} onViewModeChange={setViewMode} />

      <PropertyResults
        viewMode={viewMode}
        properties={list.properties}
        isLoading={list.isLoading}
        mapParams={list.mapParams}
      />

      <TablePagination
        page={list.page}
        pageSize={list.pageSize}
        totalItems={list.totalItems}
        onPageChange={list.setPage}
      />
    </AppLayout>
  )
}

export default Imoveis
