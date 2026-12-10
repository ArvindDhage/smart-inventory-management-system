import { NavLink } from 'react-router'
import { useUser } from '../context/UserContext'
import type { UserRole } from '../types/Users'

const menu: { label: string; path: string; roles: UserRole[] }[] = [
    { label: 'Dashboard',    path: '/dashboard',    roles: ['Admin', 'Manager'] },
    { label: 'Transactions', path: '/transactions', roles: ['Admin', 'Manager'] },
    { label: 'Category',     path: '/category',     roles: ['Admin'] },
    { label: 'Product',      path: '/product',      roles: ['Admin', 'Manager'] },
    { label: 'Supplier',     path: '/supplier',     roles: ['Admin'] },
    { label: 'Purchase',     path: '/purchase',     roles: ['Admin', 'Manager'] },
    { label: 'Sell',         path: '/sell',         roles: ['Admin', 'Manager'] },
    { label: 'Profile',      path: '/profile',      roles: ['Admin', 'Manager'] },
]

export default function Sidebar() {
    const { user, setUser } = useUser()

    const handleLogout = () => {
        sessionStorage.clear()
        setUser(undefined)
    }

    return (
        <aside className="flex min-h-screen w-56 flex-col bg-gray-900 text-white">
            <h1 className="px-6 py-6 text-2xl font-bold text-brand">IMS</h1>

            <nav className="flex flex-1 flex-col gap-1 px-3">
                {menu
                    .filter((item) => user && item.roles.includes(user.role))
                    .map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `rounded-lg px-3 py-2 text-sm transition ${
                                    isActive ? 'bg-brand font-semibold' : 'text-gray-300 hover:bg-gray-800'
                                }`
                            }
                        >
                            {item.label}
                        </NavLink>
                    ))}
            </nav>

            <button
                onClick={handleLogout}
                className="m-3 rounded-lg px-3 py-2 text-left text-sm text-gray-300 hover:bg-gray-800"
            >
                Logout
            </button>
        </aside>
    )
}