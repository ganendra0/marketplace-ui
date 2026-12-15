import { createContext, useContext, type ReactNode } from 'react'
import type { User } from '../types'
import { useLocalStorage } from '../hooks/useLocalStorage'
interface AuthCtx { user: User | null; login: (u: User) => void; logout: () => void }
const Ctx = createContext<AuthCtx | null>(null)
const isUser = (value: unknown): value is User | null => value === null || (!!value && typeof value === 'object' && 'name' in value && 'email' in value && typeof value.name === 'string' && typeof value.email === 'string')
export const useAuth = () => { const c = useContext(Ctx); if (!c) throw new Error('useAuth outside AuthProvider'); return c }
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useLocalStorage<User | null>('nz_user', null, isUser)
  return <Ctx.Provider value={{ user, login: setUser, logout: () => setUser(null) }}>{children}</Ctx.Provider>
}
