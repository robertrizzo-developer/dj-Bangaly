import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"

type OverlayContextValue = {
  isOpen: boolean
  register: () => () => void
}

const OverlayContext = createContext<OverlayContextValue | null>(null)

export function OverlayProvider({ children }: { children: ReactNode }) {
  const [openCount, setOpenCount] = useState(0)

  const register = useCallback(() => {
    setOpenCount((count) => count + 1)
    return () => setOpenCount((count) => Math.max(0, count - 1))
  }, [])

  const value = useMemo(
    () => ({ isOpen: openCount > 0, register }),
    [openCount, register],
  )

  return (
    <OverlayContext.Provider value={value}>{children}</OverlayContext.Provider>
  )
}

/** Call from modals/overlays so global UI (e.g. scroll-to-top) can hide. */
export function useOverlayLock(): void {
  const ctx = useContext(OverlayContext)
  if (!ctx) return

  useEffect(() => ctx.register(), [ctx])
}

export function useOverlayOpen(): boolean {
  return useContext(OverlayContext)?.isOpen ?? false
}
