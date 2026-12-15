import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react'
const Ctx = createContext<(m: string) => void>(() => {})
export const useToast = () => useContext(Ctx)
export function ToastProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState(''); const t = useRef<number | undefined>(undefined)
  const show = useCallback((m: string) => { setMsg(m); window.clearTimeout(t.current); t.current = window.setTimeout(() => setMsg(''), 2200) }, [])
  return <Ctx.Provider value={show}>{children}
    <div role="status" className={`fixed bottom-7 left-1/2 z-[60] -translate-x-1/2 bg-charcoal px-6 py-3 text-white transition-all ${msg ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>{msg}</div></Ctx.Provider>
}
