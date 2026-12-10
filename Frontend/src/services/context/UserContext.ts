import { createContext, useContext, type Dispatch, type SetStateAction } from 'react'
import type { User } from '../../types/Users'

type UserContextType = {
    user: User | undefined
    setUser: Dispatch<SetStateAction<User | undefined>>
}

export const UserContext = createContext<UserContextType | undefined>(undefined)

export function useUser() {
    const ctx = useContext(UserContext)
    if (!ctx) throw new Error('useUser must be used inside UserContext')
    return ctx
}