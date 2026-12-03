import { useState } from 'react'
import { useDebouncedValue } from '@/shared/hooks/ui/useDebouncedValue'
import { PAGE_SIZE } from '@/shared/constants/ui/pagination'

export function useListPagination() {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const debouncedSearch = useDebouncedValue(search)

  function handleSearchChange(value: string) {
    setSearch(value)
    setPage(1)
  }

  return {
    search,
    debouncedSearch,
    page,
    setPage,
    pageSize: PAGE_SIZE,
    skip: (page - 1) * PAGE_SIZE,
    onSearchChange: handleSearchChange,
  }
}
