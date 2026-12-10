import { useLocation } from 'react-router'
import { Search, Bell, ChevronDown } from 'lucide-react'
import { useUser } from '../context/UserContext'

const titles: Record<string, string> = {
    '/dashboard': 'Dashboard',
    '/transactions': 'Transactions',
    '/category': 'Categories',
    '/product': 'Products',
    '/supplier': 'Suppliers',
    '/purchase': 'Purchase',
    '/sell': 'Sell',
    '/profile': 'Profile',
}

export default function Header() {
    const { user } = useUser()
    const { pathname } = useLocation()
    const title = titles[pathname] ?? 'Dashboard'

    const initials = (user?.name ?? '')
        .split(' ')
        .map((w) => w[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()

    return (
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-gray-200/70 bg-white/80 px-8 py-4 shadow-sm backdrop-blur-md">
            {/* Left: breadcrumb + title */}
            <div>
                <p className="text-[11px] font-semibold tracking-widest text-gray-400">
                    INVENTORY <span className="mx-1 text-gray-300">/</span>
                    <span className="text-brand">{title.toUpperCase()}</span>
                </p>
                <h1 className="text-2xl font-bold tracking-tight text-gray-900">{title}</h1>
            </div>

            {/* Right */}
            <div className="flex items-center gap-4">
                {/* Search (focus par badi aur purple glow) */}
                <div className="flex w-72 items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2.5 transition-all duration-300 focus-within:w-80 focus-within:border-brand focus-within:bg-white focus-within:ring-4 focus-within:ring-brand/10">
                    <Search size={16} className="text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search inventory..."
                        className="flex-1 bg-transparent text-sm outline-none placeholder:text-gray-400"
                    />
                    <kbd className="rounded-md border border-gray-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-gray-400">
                        ⌘ K
                    </kbd>
                </div>

                {/* Bell */}
                <button className="relative rounded-full border border-gray-200 bg-white p-2.5 text-gray-600 transition hover:bg-brand-soft hover:text-brand">
                    <Bell size={18} />
                    <span className="absolute right-2 top-2 flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
                    </span>
                </button>

                {/* User pill */}
                <div className="flex cursor-pointer items-center gap-3 rounded-full border border-gray-200 bg-white py-1 pl-1 pr-4 transition hover:shadow-md">
                    <div className="relative">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-brand to-indigo-400 text-sm font-semibold text-white">
                            {initials}
                        </div>
                        <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
                    </div>
                    <div className="leading-tight">
                        <p className="text-sm font-semibold text-gray-900">{user?.name}</p>
                        <p className="text-xs text-gray-500">
                            {user?.role === 'Admin' ? 'Administrator' : 'Manager'}
                        </p>
                    </div>
                    <ChevronDown size={16} className="text-gray-400" />
                </div>
            </div>
        </header>
    )
}