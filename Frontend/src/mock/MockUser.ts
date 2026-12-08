
export interface MockUser {
    id: number;
    name: string;
    email: string;
    password: string;
    role: 'ADMIN' | 'MANAGER';
    token?: string;
}

export const mockUsers: MockUser[] = [
    {
        id: 1,
        name: 'Admin User',
        email: 'admin@inventiq.com',
        password: 'admin123',
        role: 'ADMIN'
    },
    {
        id: 2,
        name: 'Manager User',
        email: 'manager@inventiq.com',
        password: 'manager123',
        role: 'MANAGER'
    }
];
