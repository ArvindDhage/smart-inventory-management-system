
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
    transactions?: any //Transaction[]
    token?: string
}

export interface SigninUserResponse{
    status : 'success' | 'error'
    data : User
    error? : any
}

export interface APIUserResponse<T>{
    status : 'success' | 'error'
    data : T
    error? : any
}
