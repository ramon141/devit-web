import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { LayoutGridIcon, MapIcon, TableIcon, HousePlusIcon } from 'lucide-react'
import AppLayout from '@/components/layout/shell/AppLayout'
import ListToolbar from '@/components/list/ListToolbar'
import ExportMenu from '@/components/list/ExportMenu'
import PageHeaderAction from '@/components/layout/page/PageHeaderAction'
import TablePagination from '@/components/list/TablePagination'
import JoyrideWrapper from '@/components/feedback/JoyrideWrapper'
import TourFab from '@/components/feedback/TourFab'
import { Button } from '@/components/ui/display/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/overlay/tooltip'
import { usePropertyList } from '@/pages/crm/Imoveis/hooks/usePropertyList'
import { useProprietaTour } from '@/pages/crm/Imoveis/hooks/useProprietaTour'
import { useViewMode, type ViewMode } from '@/pages/crm/Imoveis/hooks/useViewMode'
import PropertyTable from '@/pages/crm/Imoveis/components/list/PropertyTable'
import PropertyCard from '@/pages/crm/Imoveis/components/list/PropertyCard'
import PropertyMapView from '@/pages/crm/Imoveis/components/list/PropertyMapView'
import PropertyFilters from '@/pages/crm/Imoveis/components/list/PropertyFilters'
import PropertyKindTabs from '@/pages/crm/Imoveis/components/list/PropertyKindTabs'
import PropertyKindPickerModal from '@/pages/crm/Imoveis/components/modals/PropertyKindPickerModal'

const VIEW_OPTIONS = [
  { mode: 'table', icon: TableIcon, labelKey: 'list.viewTable' },
  { mode: 'cards', icon: LayoutGridIcon, labelKey: 'list.viewCards' },
  { mode: 'map', icon: MapIcon, labelKey: 'list.viewMap' },
] as const satisfies ReadonlyArray<{
  mode: ViewMode
  icon: typeof TableIcon
  labelKey: string
}>

function Imoveis() {
  const { t } = useTranslation('imoveis')
  const navigate = useNavigate()
  const [viewMode, setViewMode] = useViewMode()
  const [kindPickerOpen, setKindPickerOpen] = useState(false)
  const {
    properties,
    where,
    mapParams,
    isLoading,
    totalItems,
    pageSize,
    page,
    setPage,
    search,
    onSearchChange,
    filters,
    setFilters,
  } = usePropertyList()
  const { run, stepIndex, tourKey, steps, handleJoyrideCallback, startTour } = useProprietaTour()

  return (
    <AppLayout
      title={t('list.pageTitle')}
      description={t('list.pageDescription')}
    >
      <JoyrideWrapper
        steps={steps}
        run={run}
        stepIndex={stepIndex}
        tourKey={tourKey}
        onEvent={handleJoyrideCallback}
      />
      <TourFab onClick={startTour} />

      <PageHeaderAction>
        <ExportMenu
          path="/properties/export"
          params={{ filter: { where } }}
        />
      </PageHeaderAction>

      <ListToolbar
        search={search}
        onSearchChange={onSearchChange}
        searchPlaceholder={t('list.searchPlaceholder')}
        onNewClick={() => setKindPickerOpen(true)}
        newLabel={t('list.newLabel')}
        newIcon={HousePlusIcon}
        searchWrapperId="proprieta-search-filter"
        newButtonId="proprieta-new-btn"
        filters={
          <div className="grid w-full gap-3">
            <PropertyKindTabs
              activeKind={filters.kind}
              onChange={(kind) => setFilters({ ...filters, kind })}
            />

            <PropertyFilters filters={filters} onChange={setFilters} />
          </div>
        }
      />

      <PropertyKindPickerModal
        open={kindPickerOpen}
        onOpenChange={setKindPickerOpen}
        onSelect={(categoryId) =>
          navigate(
            categoryId
              ? `/gestionale/proprieta/nuovo?categoryId=${categoryId}`
              : '/gestionale/proprieta/nuovo',
          )
        }
      />

      <div id="proprieta-view-toggle" className="mb-3 flex justify-end gap-1">
        {VIEW_OPTIONS.map(({ mode, icon: Icon, labelKey }) => (
          <Tooltip key={mode}>
            <TooltipTrigger
              render={
                <Button
                  variant={viewMode === mode ? 'secondary' : 'ghost'}
                  size="icon-sm"
                  aria-label={t(labelKey)}
                  onClick={() => setViewMode(mode)}
                >
                  <Icon className="size-4" />
                </Button>
              }
            />
            <TooltipContent>{t(labelKey)}</TooltipContent>
          </Tooltip>
        ))}
      </div>

      {viewMode === 'map' && <PropertyMapView params={mapParams} />}

      {viewMode === 'table' && <PropertyTable properties={properties} isLoading={isLoading} />}

      {viewMode === 'cards' && (
        <div className="grid gap-3">
          {!isLoading && properties.length === 0 && (
            <p className="col-span-full py-8 text-center text-muted-foreground">{t('list.emptyCards')}</p>
          )}
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      )}

      <TablePagination
        page={page}
        pageSize={pageSize}
        totalItems={totalItems}
        onPageChange={setPage}
      />
    </AppLayout>
  )
}

export default Imoveis
