import { useCallback, useState } from 'react'

export function useLocalSet(storageKey: string) {
  const [checked, setChecked] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(storageKey)
      if (!raw) return new Set()
      const arr = JSON.parse(raw) as string[]
      return new Set(Array.isArray(arr) ? arr : [])
    } catch {
      return new Set()
    }
  })

  const persist = useCallback(
    (next: Set<string>) => {
      setChecked(next)
      localStorage.setItem(storageKey, JSON.stringify([...next]))
    },
    [storageKey],
  )

  const toggle = useCallback(
    (id: string) => {
      const next = new Set(checked)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      persist(next)
    },
    [checked, persist],
  )

  const clear = useCallback(() => persist(new Set()), [persist])

  return { checked, toggle, clear, size: checked.size }
}
