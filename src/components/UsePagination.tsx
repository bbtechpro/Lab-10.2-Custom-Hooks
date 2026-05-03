import { useCallback, useEffect, useMemo, useState } from 'react'

function clampPage(page: number, totalPages: number): number {
  if (totalPages <= 0) return 1
  return Math.min(Math.max(1, Math.floor(page)), totalPages)
}

function normalizeItemsPerPage(itemsPerPage: number): number {
  if (
    typeof itemsPerPage !== 'number' ||
    !Number.isFinite(itemsPerPage) ||
    itemsPerPage <= 0
  ) {
    return 10
  }
  return Math.floor(itemsPerPage)
}

/** Client-side pagination: empty lists yield totalPages 0; invalid itemsPerPage falls back to 10. */
export function usePagination<T>(items: T[], itemsPerPage: number) {
  const perPage = normalizeItemsPerPage(itemsPerPage)

  const totalPages = useMemo(() => {
    if (items.length === 0) return 0
    return Math.ceil(items.length / perPage)
  }, [items.length, perPage])

  const [currentPage, setCurrentPageState] = useState(1)

  const safePage = clampPage(currentPage, totalPages)

  useEffect(() => {
    if (safePage !== currentPage) {
      setCurrentPageState(safePage)
    }
  }, [safePage, currentPage])

  const setCurrentPage = useCallback(
    (page: number | ((prev: number) => number)) => {
      setCurrentPageState((prev) => {
        const prevSafe = clampPage(prev, totalPages)
        const resolved = typeof page === 'function' ? page(prevSafe) : page
        return clampPage(resolved, totalPages)
      })
    },
    [totalPages],
  )

  const currentItems = useMemo(
    () => items.slice((safePage - 1) * perPage, safePage * perPage),
    [items, safePage, perPage],
  )

  return { currentPage: safePage, setCurrentPage, totalPages, currentItems }
}
