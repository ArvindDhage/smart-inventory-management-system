
import { mockUsers } from './MockUser';

export const mockSignin = async (email: string, password: string) => {

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const user = mockUsers.find(
        u => u.email === email && u.password === password
    );

    if (!user) {
        return {
            status: 'error',
            error: 'Invalid email or password',
            data: null
        };
    }

    return {
        status: 'success',
        error: null,
        data: {
            id: user.id,
            name: user.name,
            email: user.email,
            phoneNumber: '9876543210',
            createdAt: new Date().toISOString(),
            role: user.role,
            token: `mock-jwt-token-${user.id}`
        }
    };
};
