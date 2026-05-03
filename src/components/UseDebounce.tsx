import { useEffect, useMemo, useState } from 'react'

function normalizeDelay(delay: number): number {
  if (typeof delay !== 'number' || !Number.isFinite(delay)) return 500
  return Math.max(0, delay)
}

/** Debounces `value`; when `delay` changes, the previous timer is cleared and a new one starts with the updated delay. */
export function useDebounce(value: string, delay: number) {
  const safeDelay = useMemo(() => normalizeDelay(delay), [delay])

  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const handler = window.setTimeout(() => {
      setDebouncedValue(value)
    }, safeDelay)

    return () => window.clearTimeout(handler)
  }, [value, safeDelay])

  return debouncedValue
}
