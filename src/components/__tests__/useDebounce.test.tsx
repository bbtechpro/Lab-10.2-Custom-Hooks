import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { useDebounce } from '../UseDebounce'

describe('useDebounce', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  test('debounces updates until delay elapses', () => {
    const { result, rerender } = renderHook(({ v }) => useDebounce(v, 500), {
      initialProps: { v: 'first' },
    })

    expect(result.current).toBe('first')

    rerender({ v: 'second' })
    expect(result.current).toBe('first')

    act(() => vi.advanceTimersByTime(499))
    expect(result.current).toBe('first')

    act(() => vi.advanceTimersByTime(1))
    expect(result.current).toBe('second')
  })

  test('when delay changes: cleanup clears prior timer and new delay applies from scratch', () => {
    const { result, rerender } = renderHook(({ v, d }: { v: string; d: number }) => useDebounce(v, d), {
      initialProps: { v: 'a', d: 500 },
    })

    rerender({ v: 'b', d: 500 })
    act(() => vi.advanceTimersByTime(200))

    rerender({ v: 'b', d: 800 })

    act(() => vi.advanceTimersByTime(799))
    expect(result.current).toBe('a')

    act(() => vi.advanceTimersByTime(1))
    expect(result.current).toBe('b')
  })

  test('negative delay is clamped to 0 (fires on next timer flush)', () => {
    const { result, rerender } = renderHook(({ v }) => useDebounce(v, -100), {
      initialProps: { v: 'x' },
    })

    rerender({ v: 'y' })
    act(() => vi.advanceTimersByTime(0))
    expect(result.current).toBe('y')
  })

  test('NaN delay falls back to 500ms', () => {
    const { result, rerender } = renderHook(({ v }) => useDebounce(v, NaN), {
      initialProps: { v: 'p' },
    })

    rerender({ v: 'q' })
    act(() => vi.advanceTimersByTime(499))
    expect(result.current).toBe('p')
    act(() => vi.advanceTimersByTime(1))
    expect(result.current).toBe('q')
  })
})
