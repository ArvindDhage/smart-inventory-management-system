
import React, { createContext, useState, type Dispatch, type SetStateAction } from 'react'
import type { User } from './types/Users'
import UserSigninPage from './pages/SigninPage'

type UserContextType = {
    user: User | undefined
    setUser: Dispatch<SetStateAction<User | undefined>>
}

export const UserContext = createContext<UserContextType | undefined>(undefined)

export default function App() {

    const [user, setUser] = useState<User>()

    return (
        <UserContext value={{ user, setUser }}>

            {!user ? (
                <UserSigninPage />
            ) : String(user.role) === 'ADMIN' ? (
                <div>
                    <h1>Admin Dashboard</h1>
                    <h2>Welcome {user.name}</h2>
                </div>
            ) : (
                <div>
                    <h1>Manager Dashboard</h1>
                    <h2>Welcome {user.name}</h2>
                </div>
            )}

        </UserContext>
    )
}
