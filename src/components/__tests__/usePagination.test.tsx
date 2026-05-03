import { act, renderHook, waitFor } from '@testing-library/react'
import { describe, expect, test } from 'vitest'
import { usePagination } from '../UsePagination'

describe('usePagination', () => {
  test('when totalItems is 0: totalPages is 0, slice is empty, currentPage is 1', () => {
    const { result } = renderHook(() => usePagination([], 10))

    expect(result.current.totalPages).toBe(0)
    expect(result.current.currentItems).toEqual([])
    expect(result.current.currentPage).toBe(1)
  })

  test('invalid itemsPerPage (0 / NaN / negative) falls back to 10', () => {
    const three = [1, 2, 3]

    const { result: zeroPerPage } = renderHook(() => usePagination(three, 0))
    expect(zeroPerPage.current.totalPages).toBe(1)
    expect(zeroPerPage.current.currentItems).toEqual(three)

    const { result: nanPerPage } = renderHook(() => usePagination(three, NaN))
    expect(nanPerPage.current.totalPages).toBe(1)

    const { result: negPerPage } = renderHook(() => usePagination(three, -5))
    expect(negPerPage.current.totalPages).toBe(1)
  })

  test('when list shrinks below current page, page clamps down via effect', async () => {
    const big = Array.from({ length: 100 }, (_, i) => i)

    const { result, rerender } = renderHook(({ items }: { items: number[] }) => usePagination(items, 10), {
      initialProps: { items: big },
    })

    act(() => result.current.setCurrentPage(10))
    expect(result.current.currentPage).toBe(10)

    act(() => rerender({ items: Array.from({ length: 15 }, (_, i) => i) }))

    await waitFor(() => {
      expect(result.current.totalPages).toBe(2)
      expect(result.current.currentPage).toBe(2)
      expect(result.current.currentItems.length).toBeGreaterThan(0)
    })
  })

  test('setCurrentPage respects bounds when totalPages > 0', () => {
    const items = Array.from({ length: 25 }, (_, i) => i)
    const { result } = renderHook(() => usePagination(items, 10))

    act(() => result.current.setCurrentPage(999))
    expect(result.current.currentPage).toBe(3)

    act(() => result.current.setCurrentPage(-5))
    expect(result.current.currentPage).toBe(1)
  })

  test('when empty list, setCurrentPage keeps page at 1', () => {
    const { result } = renderHook(() => usePagination([], 10))

    act(() => result.current.setCurrentPage(5))
    expect(result.current.currentPage).toBe(1)
  })
})
