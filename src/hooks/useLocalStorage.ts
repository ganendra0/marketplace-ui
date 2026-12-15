import { useEffect, useState } from 'react'
export function useLocalStorage<T>(key: string, initial: T, isValid?: (value: unknown) => value is T) {
  const [v, setV] = useState<T>(() => {
    try {
      const s = localStorage.getItem(key)
      if (!s) return initial
      const value: unknown = JSON.parse(s)
      return !isValid || isValid(value) ? value as T : initial
    } catch { return initial }
  })
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(v)) } catch { /* storage unavailable */ } }, [key, v])
  return [v, setV] as const
}
