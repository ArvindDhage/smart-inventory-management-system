
export const Role = {
    Admin: 'Admin',
    Manager: 'Manager'
} as const

export type UserRole = typeof Role[keyof typeof Role]

export interface User {
    id: number
    name: string
    email: string
    phoneNumber: string
    role: UserRole
    createdAt: string
    transactions?: unknown[] //Transaction[]
    token?: string
}

export interface SigninUserResponse{
    status : 'success' | 'error'
    data : User
    error? : unknown
}

export interface APIUserResponse<T>{
    status : 'success' | 'error'
    data : T
    error? : unknown
}
