import { useState } from 'react'
import { Boxes, Tag, AlertTriangle, Truck } from 'lucide-react'
import { useUser } from '../context/UserContext'
import StatCard from '../components/StatCard'
import InventoryOverview from '../components/InventoryOverview'
import StockByCategory from '../components/StockByCategory'
import RecentTransactions from '../components/RecentTransactions'
import LowStockList from '../components/LowStockList'
import { mockProducts, mockSuppliers } from '../mock/MockData'
import { formatINR } from '../utils/format'

const LOW_STOCK_LIMIT = 5

function getGreeting(date: Date) {
    const hour = date.getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 17) return 'Good afternoon'
    return 'Good evening'
}

function formatDate(date: Date, withYear = false) {
    return date.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        ...(withYear && { year: 'numeric' }),
    })
}

export default function AdminDashboard() {
    const { user } = useUser()
    const [now] = useState(() => new Date())

    const firstName = user?.name.split(' ')[0]
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)

    const inventoryValue = mockProducts.reduce((sum, p) => sum + p.price * p.stock, 0)
    const lowStockCount = mockProducts.filter((p) => p.stock < LOW_STOCK_LIMIT).length
    const activeSuppliers = mockSuppliers.filter((s) => s.active).length

    return (
        <div>
            {/* Greeting + Reporting period */}
            <div className="mb-8 flex items-start justify-between">
                <div>
                    <h2 className="text-3xl font-semibold tracking-tight text-gray-900">
                        {getGreeting(now)}, {firstName}
                    </h2>
                    <p className="mt-2 text-gray-500">Here's what's happening with your inventory today.</p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm">
                    <p className="text-[10px] font-semibold tracking-widest text-gray-400">REPORTING PERIOD</p>
                    <p className="mt-1 text-sm font-semibold text-gray-900">
                        {formatDate(monthStart)} – {formatDate(now, true)}
                    </p>
                </div>
            </div>

            {/* Stat cards (badges abhi mock/placeholder hain) */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard icon={Boxes} tone="purple" badge="+12.4%" label="Inventory value" value={formatINR(inventoryValue)} />
                <StatCard icon={Tag} tone="blue" badge="+8.2%" label="Total products" value={mockProducts.length} />
                <StatCard icon={AlertTriangle} tone="orange" badge="-4 today" badgeType="down" label="Low stock items" value={lowStockCount} />
                <StatCard icon={Truck} tone="green" badge="+2 new" label="Active suppliers" value={activeSuppliers} />
            </div>

            {/* Charts */}
            <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
                <InventoryOverview />
                <StockByCategory />
            </div>

            {/* Transactions + Low stock */}
            <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
                <RecentTransactions />
                <LowStockList />
            </div>
        </div>
    )
}