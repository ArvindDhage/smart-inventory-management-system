import { NavLink } from 'react-router'
import {
    LayoutDashboard, ArrowLeftRight, Tag, Package, Truck,
    ShoppingCart, MonitorUp, User as UserIcon, LogOut, Box,
    type LucideIcon,
} from 'lucide-react'
import { useUser } from '../context/UserContext'
import type { UserRole } from '../types/Users'
import { mockProducts } from '../mock/MockData'

const LOW_STOCK_LIMIT = 5

const menu: { label: string; path: string; icon: LucideIcon; roles: UserRole[] }[] = [
    { label: 'Dashboard',    path: '/dashboard',            icon: LayoutDashboard, roles: ['Admin', 'Manager'] },
    { label: 'Transactions', path: '/transactions',         icon: ArrowLeftRight,  roles: ['Admin', 'Manager'] },
    { label: 'History',      path: '/transactions-history', icon: ArrowLeftRight,  roles: ['Admin', 'Manager'] },
    { label: 'Categories',   path: '/category',             icon: Tag,             roles: ['Admin'] },
    { label: 'Products',     path: '/product',              icon: Package,         roles: ['Admin', 'Manager'] },
    { label: 'Suppliers',    path: '/supplier',             icon: Truck,           roles: ['Admin'] },
    { label: 'Purchase',     path: '/purchase',             icon: ShoppingCart,    roles: ['Admin', 'Manager'] },
    { label: 'Sell',         path: '/sell',                 icon: MonitorUp,       roles: ['Admin', 'Manager'] },
    { label: 'Profile',      path: '/profile',              icon: UserIcon,        roles: ['Admin', 'Manager'] },
]

export default function Sidebar() {
    const { user, setUser } = useUser()

    const handleLogout = () => {
        sessionStorage.clear()
        setUser(undefined)
    }

    const wellStocked = mockProducts.filter((p) => p.stock >= LOW_STOCK_LIMIT).length
    const healthPercent = Math.round((wellStocked / mockProducts.length) * 100)

    return (
        <aside className="sticky top-0 flex h-screen w-72 shrink-0 flex-col border-r border-gray-200 bg-white">
            {/* Logo */}
            <div className="flex items-center gap-3 px-6 py-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white shadow-lg shadow-brand/30">
                    <Box size={22} />
                </div>
                <div>
                    <p className="text-xl font-bold leading-tight text-gray-900">INVENTORY</p>
                    <p className="text-[11px] tracking-wider text-gray-400">INVENTORY SUITE</p>
                </div>
            </div>

            {/* Menu */}
            <p className="px-6 pb-2 pt-4 text-[11px] font-semibold tracking-widest text-gray-400">
                WORKSPACE
            </p>
            <nav className="flex flex-col gap-1 px-3">
                {menu
                    .filter((item) => user && item.roles.includes(user.role))
                    .map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-all duration-200 ${
                                    isActive
                                        ? 'border-l-4 border-brand bg-brand-soft font-semibold text-brand'
                                        : 'text-gray-600 hover:translate-x-1 hover:bg-gray-50 hover:text-gray-900'
                                }`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    <item.icon size={18} />
                                    <span className="flex-1">{item.label}</span>
                                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-brand" />}
                                </>
                            )}
                        </NavLink>
                    ))}
            </nav>

            {/* Bottom */}
            <div className="mt-auto px-3 pb-3">
                <div className="mb-3 rounded-2xl bg-brand-soft/70 p-4 ring-1 ring-brand/10">
                    <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-white text-brand shadow-sm">
                        <Box size={18} />
                    </div>
                    <p className="text-sm font-semibold text-gray-900">Stock health</p>
                    <p className="mt-1 text-xs text-gray-500">
                        {healthPercent}% of your products are well stocked.
                    </p>
                    <div className="mt-3 h-1.5 w-full rounded-full bg-white">
                        <div
                            className="h-1.5 rounded-full bg-brand transition-all"
                            style={{ width: `${healthPercent}%` }}
                        />
                    </div>
                </div>

                <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-gray-600 transition-all duration-200 hover:translate-x-1 hover:bg-gray-50 hover:text-gray-900"
                >
                    <LogOut size={18} />
                    Log out
                </button>
            </div>
        </aside>
    )
}